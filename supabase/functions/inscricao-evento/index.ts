import { createClient } from "npm:@supabase/supabase-js@2";
import { validarInscricao } from "./validacao.ts";
import { enviarInscricaoCapi } from "./meta.ts";

// Inscrição em evento da franqueadora (masterclass, aula aberta). Mesmo
// esqueleto de segurança da captura-franquia: origem permitida, limite por IP
// e por contato, honeypot, escrita só via service_role.
//
// O que é diferente: a resposta devolve o link do grupo do WhatsApp do evento.
// A página redireciona a pessoa direto pro grupo, sem página de obrigado -- e
// o link só sai daqui DEPOIS que a inscrição está gravada.
const origens = (Deno.env.get("CAPTURA_ALLOWED_ORIGINS") ?? "").split(",").map((s) => s.trim()).filter(Boolean);
const rateSecret = Deno.env.get("CAPTURA_RATE_SECRET");
const dbSecret = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
const supabaseUrl = Deno.env.get("SUPABASE_URL");

Deno.serve(async (req) => {
  const origin = req.headers.get("origin") ?? "";
  const permitido = origens.includes(origin);
  const cabecalhos = { "Access-Control-Allow-Origin": permitido ? origin : "null",
    "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "content-type",
    "Vary": "Origin", "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
  const resposta = (status: number, corpo: Record<string, unknown>) =>
    new Response(JSON.stringify(corpo), { status, headers: cabecalhos });
  const erro = (status: number, mensagem: string) => resposta(status, { mensagem });
  if (!permitido) return erro(403, "Origem não permitida.");
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cabecalhos });
  if (req.method !== "POST") return erro(405, "Método não permitido.");
  if (!rateSecret || !dbSecret || !supabaseUrl) return erro(503, "Inscrições temporariamente indisponíveis.");
  if (!req.headers.get("content-type")?.startsWith("application/json")) return erro(415, "Envie JSON.");
  let entrada: ReturnType<typeof validarInscricao>;
  try {
    if (Number(req.headers.get("content-length") ?? 0) > 8192) return erro(413, "Envio muito grande.");
    const corpo = await req.text();
    if (corpo.length > 8192) return erro(413, "Envio muito grande.");
    entrada = validarInscricao(JSON.parse(corpo));
  } catch (falha) {
    return erro(400, falha instanceof Error ? falha.message : "Dados inválidos.");
  }
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim();
  if (!ip || ip.length > 64) return erro(503, "Inscrições temporariamente indisponíveis.");

  const chave = await crypto.subtle.importKey("raw", new TextEncoder().encode(rateSecret),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const hash = async (valor: string) => Array.from(new Uint8Array(await crypto.subtle.sign("HMAC", chave,
    new TextEncoder().encode(valor)))).map((byte) => byte.toString(16).padStart(2, "0")).join("");
  const admin = createClient(supabaseUrl, dbSecret, { auth: { persistSession: false, autoRefreshToken: false } });
  // Prefixo "evento-" separa os baldes do limitador: inscrição em masterclass
  // não consome a cota de quem depois quiser pedir reunião de franquia.
  const { data: admitido, error: limiteErro } = await admin.rpc("franquia_captura_admitir", {
    p_ip_hash: await hash(`evento-ip:${ip}`), p_contato_hash: await hash(`evento-contato:${entrada.whatsappDigitos}`),
  });
  if (limiteErro) {
    console.error("Falha ao validar limite da inscricao", limiteErro.code);
    return erro(503, "Não foi possível enviar agora. Tente mais tarde.");
  }
  if (!admitido) return erro(429, "Muitas tentativas. Aguarde e tente novamente.");

  const { data: evento, error: eventoErro } = await admin.from("franquia_eventos")
    .select("id, titulo, whatsapp_grupo_url, inscricoes_abertas").eq("slug", entrada.evento).maybeSingle();
  if (eventoErro) {
    console.error("Falha ao buscar evento", eventoErro.code);
    return erro(503, "Não foi possível enviar agora. Tente mais tarde.");
  }
  if (!evento) return erro(404, "Evento não encontrado.");
  if (!evento.inscricoes_abertas) return erro(410, "As inscrições para este evento estão encerradas.");

  // ignoreDuplicates: reinscrição do mesmo WhatsApp no mesmo evento não grava
  // de novo e volta lista vazia -- é assim que sabemos que não é inscrição nova.
  const { data: gravadas, error } = await admin.from("franquia_evento_inscricoes").upsert({
    evento_id: evento.id, nome: entrada.nome, whatsapp: entrada.whatsapp,
    whatsapp_digitos: entrada.whatsappDigitos, email: entrada.email,
    utm_source: entrada.utmSource, utm_medium: entrada.utmMedium, utm_campaign: entrada.utmCampaign,
    utm_content: entrada.utmContent, utm_term: entrada.utmTerm, fbclid: entrada.fbclid, gclid: entrada.gclid,
    referrer_host: entrada.referrerHost, landing_path: entrada.landingPath,
    dados_extras: { consentimento_contato_em: new Date().toISOString(), versao_consentimento: "eventos-2026-12",
      ...(entrada.eventId ? { meta_event_id: entrada.eventId } : {}) },
  }, { onConflict: "evento_id,whatsapp_digitos", ignoreDuplicates: true }).select("id");
  if (error) {
    console.error("Falha ao registrar inscricao", error.code);
    return erro(503, "Não foi possível enviar agora. Tente mais tarde.");
  }
  const nova = (gravadas ?? []).length > 0;

  // Só inscrição NOVA vira conversão. Quem se reinscreve pra pegar o link do
  // grupo de novo continua recebendo o link, mas não conta duas vezes no Meta.
  if (nova && entrada.eventId) {
    await enviarInscricaoCapi({
      eventId: entrada.eventId, eventSourceUrl: entrada.eventSourceUrl, nomeConteudo: evento.titulo,
      email: entrada.email, whatsapp: entrada.whatsapp, fbp: entrada.fbp, fbc: entrada.fbc,
      ip, userAgent: req.headers.get("user-agent") ?? "",
    });
  }
  return resposta(201, {
    mensagem: nova ? "Inscrição confirmada." : "Você já estava inscrito.",
    nova,
    grupoUrl: evento.whatsapp_grupo_url,
  });
});

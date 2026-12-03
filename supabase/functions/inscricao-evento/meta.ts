// Conversions API do Meta para inscrição em evento -- mesmo desenho da
// captura de franquia (ver captura-franquia/meta.ts): servidor + pixel com o
// mesmo event_id, dados pessoais só em hash SHA-256, nunca lança.
//
// Diferença proposital: o evento aqui é `CompleteRegistration`, não `Lead`.
// `Lead` fica reservado pra quem pediu reunião de franquia. Se a inscrição da
// masterclass também contasse como Lead, uma campanha de franquia otimizada
// por Lead passaria a aprender com estudante se inscrevendo em aula grátis --
// e o custo por lead de franquia no relatório viraria ficção.

const datasetId = Deno.env.get("META_DATASET_ID");
const token = Deno.env.get("META_CAPI_TOKEN");
const testCode = Deno.env.get("META_CAPI_TEST_CODE");

export interface EventoInscricao {
  eventId: string;
  eventSourceUrl: string | null;
  nomeConteudo: string;
  email: string | null;
  whatsapp: string;
  fbp: string | null;
  fbc: string | null;
  ip: string;
  userAgent: string;
}

async function sha256(valor: string): Promise<string> {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(valor));
  return Array.from(new Uint8Array(bytes)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

// E.164 sem "+": brasileiro sem DDI ganha o 55; estrangeiro fica como veio.
function normalizarTelefone(valor: string): string {
  const digitos = valor.replace(/\D/g, "");
  if (digitos.length === 10 || digitos.length === 11) return "55" + digitos;
  return digitos;
}

export async function enviarInscricaoCapi(evento: EventoInscricao): Promise<void> {
  if (!datasetId || !token) {
    console.error("CAPI nao configurado: META_DATASET_ID ou META_CAPI_TOKEN ausente neste isolate");
    return;
  }
  try {
    const userData: Record<string, unknown> = {
      client_ip_address: evento.ip,
      client_user_agent: evento.userAgent,
      ph: [await sha256(normalizarTelefone(evento.whatsapp))],
    };
    if (evento.email) userData.em = [await sha256(evento.email.trim().toLowerCase())];
    if (evento.fbp) userData.fbp = evento.fbp;
    if (evento.fbc) userData.fbc = evento.fbc;
    const payload = {
      data: [{
        event_name: "CompleteRegistration",
        event_time: Math.floor(Date.now() / 1000),
        event_id: evento.eventId,
        action_source: "website",
        ...(evento.eventSourceUrl ? { event_source_url: evento.eventSourceUrl } : {}),
        user_data: userData,
        custom_data: { content_name: evento.nomeConteudo },
      }],
      access_token: token,
      ...(testCode ? { test_event_code: testCode } : {}),
    };
    const resposta = await fetch(`https://graph.facebook.com/v21.0/${datasetId}/events`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(5000),
    });
    const corpo = await resposta.json().catch(() => null);
    if (!resposta.ok) {
      console.error("CAPI recusou a inscricao", resposta.status, corpo?.error?.code ?? "sem codigo");
      return;
    }
    console.log("CAPI inscricao ok", "events_received=" + (corpo?.events_received ?? "?"), "event_id=" + evento.eventId);
  } catch (erro) {
    console.error("CAPI indisponivel", erro instanceof Error ? erro.name : "erro desconhecido");
  }
}

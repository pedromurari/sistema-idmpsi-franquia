export interface InscricaoValida {
  evento: string;
  nome: string;
  whatsapp: string;
  whatsappDigitos: string;
  email: string | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmContent: string | null;
  utmTerm: string | null;
  fbclid: string | null;
  gclid: string | null;
  referrerHost: string | null;
  landingPath: string | null;
  eventId: string | null;
  eventSourceUrl: string | null;
  fbp: string | null;
  fbc: string | null;
}

// Chave de "mesma pessoa" dentro do evento. Brasileiro digitando com ou sem
// o 55 tem que cair no mesmo valor ("11 99999-0000" e "+55 11 99999-0000"),
// senão a reinscrição vira linha duplicada e conversão dobrada no Meta.
// Número estrangeiro (Portugal, Angola) fica com o DDI, como veio.
export function digitosWhatsapp(valor: string): string {
  const digitos = valor.replace(/\D/g, "");
  if ((digitos.length === 12 || digitos.length === 13) && digitos.startsWith("55")) return digitos.slice(2);
  return digitos;
}

export function validarInscricao(valor: unknown): InscricaoValida {
  if (!valor || typeof valor !== "object" || Array.isArray(valor)) throw new Error("Dados inválidos.");
  const entrada = valor as Record<string, unknown>;
  const texto = (chave: string, maximo: number) => {
    const valor = entrada[chave];
    if (valor !== undefined && valor !== null && typeof valor !== "string") throw new Error("Dados inválidos.");
    const limpo = (valor ?? "").toString().trim();
    if (limpo.length > maximo) throw new Error("Campo longo demais.");
    return limpo;
  };
  // Atribuição e rastreamento vêm da URL ou de cookie, não de digitação:
  // valor estranho é cortado ou ignorado, nunca derruba uma inscrição real.
  const textoOpcional = (chave: string, maximo: number) => {
    const valor = entrada[chave];
    if (valor !== undefined && valor !== null && typeof valor !== "string") return "";
    return (valor ?? "").toString().trim().slice(0, maximo);
  };
  if (texto("empresa", 200)) throw new Error("Envio rejeitado."); // campo invisível para bots
  const evento = texto("evento", 60);
  if (!/^[a-z0-9-]{3,60}$/.test(evento)) throw new Error("Evento inválido.");
  const nome = texto("nome", 160);
  const whatsapp = texto("whatsapp", 30);
  const email = texto("email", 254).toLowerCase();
  if (nome.length < 2) throw new Error("Informe seu nome.");
  // WhatsApp é obrigatório aqui (diferente da captura de franquia): a
  // inscrição existe pra pessoa entrar no grupo e receber o link da sala.
  const whatsappDigitos = digitosWhatsapp(whatsapp);
  if (!/^\d{8,15}$/.test(whatsappDigitos)) throw new Error("WhatsApp inválido.");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("E-mail inválido.");
  if (entrada.consentimento !== true) throw new Error("Confirme o consentimento para contato.");
  const eventIdBruto = textoOpcional("eventId", 64);
  const eventId = /^[A-Za-z0-9._-]{8,64}$/.test(eventIdBruto) ? eventIdBruto : "";
  const opcional = (chave: string, maximo: number) => textoOpcional(chave, maximo) || null;
  return {
    evento, nome, whatsapp, whatsappDigitos, email: email || null,
    utmSource: opcional("utmSource", 120), utmMedium: opcional("utmMedium", 120),
    utmCampaign: opcional("utmCampaign", 160), utmContent: opcional("utmContent", 160),
    utmTerm: opcional("utmTerm", 160), fbclid: opcional("fbclid", 255), gclid: opcional("gclid", 255),
    referrerHost: opcional("referrerHost", 255), landingPath: opcional("landingPath", 255),
    eventId: eventId || null, eventSourceUrl: opcional("eventSourceUrl", 500),
    fbp: opcional("fbp", 255), fbc: opcional("fbc", 255),
  };
}

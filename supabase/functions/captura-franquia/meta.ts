// Conversions API do Meta: manda o evento de Lead pelo SERVIDOR, além do
// pixel que já dispara no navegador.
//
// Por que as duas camadas: o pixel sozinho perde uma fatia grande das
// conversões -- bloqueador de script, iOS com ATT negado, navegador que
// descarta cookie de terceiro. O servidor sempre consegue mandar.
//
// Dedup: o navegador e o servidor mandam o MESMO `event_id`. O Meta usa ele
// pra entender que é o mesmo lead e contar uma conversão só. Sem isso o
// relatório dobra e a otimização aprende errado.

// Lido no topo do módulo de propósito (custa uma leitura só por isolate), mas
// isso significa que trocar o secret NÃO afeta isolates já quentes: depois de
// mexer nos secrets, faça um deploy pra forçar isolate novo.
const datasetId = Deno.env.get("META_DATASET_ID");
const token = Deno.env.get("META_CAPI_TOKEN");
const testCode = Deno.env.get("META_CAPI_TEST_CODE"); // só em teste no Events Manager

export interface EventoLead {
  eventId: string;
  eventSourceUrl: string | null;
  email: string | null;
  whatsapp: string | null;
  cidade: string | null;
  estado: string | null;
  fbp: string | null;
  fbc: string | null;
  ip: string;
  userAgent: string;
}

async function sha256(valor: string): Promise<string> {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(valor));
  return Array.from(new Uint8Array(bytes)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

// O Meta exige E.164 sem o "+". O formulário é brasileiro e quase sempre vem
// sem DDI, então completamos com 55 quando o número tem só DDD + linha.
// Número que já venha com DDI é deixado como está.
function normalizarTelefone(valor: string): string {
  const digitos = valor.replace(/\D/g, "");
  if (digitos.length === 10 || digitos.length === 11) return "55" + digitos;
  return digitos;
}

// Advanced matching: cada dado pessoal vai como hash SHA-256, nunca em claro.
// Normalizar ANTES de hashear é obrigatório -- "Ana@X.com " e "ana@x.com"
// geram hashes diferentes e o Meta não casaria o mesmo usuário.
async function montarUserData(evento: EventoLead): Promise<Record<string, unknown>> {
  const dados: Record<string, unknown> = {
    client_ip_address: evento.ip,
    client_user_agent: evento.userAgent,
  };
  if (evento.email) dados.em = [await sha256(evento.email.trim().toLowerCase())];
  if (evento.whatsapp) {
    const telefone = normalizarTelefone(evento.whatsapp);
    if (telefone) dados.ph = [await sha256(telefone)];
  }
  if (evento.cidade) dados.ct = [await sha256(evento.cidade.trim().toLowerCase().replace(/\s/g, ""))];
  if (evento.estado) dados.st = [await sha256(evento.estado.trim().toLowerCase().replace(/\s/g, ""))];
  if (evento.fbp) dados.fbp = evento.fbp;
  if (evento.fbc) dados.fbc = evento.fbc;
  return dados;
}

// Nunca lança: o lead já está gravado no banco quando isso roda. Falha de
// rastreamento não pode derrubar a resposta pro visitante.
//
// Loga TODOS os desfechos, inclusive sucesso. Ausência de erro no log não é
// prova de envio -- sem a linha de sucesso, um secret faltando faria a
// função sair em silêncio e pareceria que estava tudo certo.
export async function enviarLeadCapi(evento: EventoLead): Promise<void> {
  if (!datasetId || !token) {
    console.error("CAPI nao configurado: META_DATASET_ID ou META_CAPI_TOKEN ausente neste isolate");
    return;
  }
  try {
    const payload = {
      data: [{
        event_name: "Lead",
        event_time: Math.floor(Date.now() / 1000),
        event_id: evento.eventId,
        action_source: "website",
        ...(evento.eventSourceUrl ? { event_source_url: evento.eventSourceUrl } : {}),
        user_data: await montarUserData(evento),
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
    // Loga só status e código, nunca o corpo inteiro: ele ecoa o payload, e o
    // payload tem hash de dado pessoal.
    const corpo = await resposta.json().catch(() => null);
    if (!resposta.ok) {
      console.error("CAPI recusou o evento", resposta.status, corpo?.error?.code ?? "sem codigo");
      return;
    }
    console.log("CAPI ok", "events_received=" + (corpo?.events_received ?? "?"), "event_id=" + evento.eventId);
  } catch (erro) {
    console.error("CAPI indisponivel", erro instanceof Error ? erro.name : "erro desconhecido");
  }
}

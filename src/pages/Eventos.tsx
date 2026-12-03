import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { CalendarDays, ClipboardCopy, ExternalLink, Loader2, Search } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { todasPaginas } from "@/lib/financeiro";
import { ErroCarregamento, selectClass } from "@/components/financeiro/Shared";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

// Eventos da franqueadora (masterclass, aula aberta) e quem se inscreveu pela
// página de captura de cada um. Só leitura: a inscrição entra pela edge
// function `inscricao-evento`, nunca por aqui.

interface Evento {
  id: string;
  titulo: string;
  inicio: string;
  local: string | null;
  whatsapp_grupo_url: string | null;
  inscricoes_abertas: boolean;
}

interface Inscricao {
  id: string;
  nome: string;
  whatsapp: string;
  whatsapp_digitos: string;
  email: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  fbclid: string | null;
  gclid: string | null;
  referrer_host: string | null;
  created_at: string;
}

const dataHora = (iso: string) =>
  new Date(iso).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" });

const dataEvento = (iso: string) =>
  new Date(iso).toLocaleString("pt-BR", {
    timeZone: "America/Sao_Paulo", weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit",
  });

// De onde a pessoa veio, em uma palavra que dá pra agrupar. UTM manda (é o
// que a gente mesmo põe nos links); sem UTM, o clique de anúncio ainda se
// denuncia pelo fbclid/gclid; sem nada disso, o site de origem ou "Direto".
export function origemInscricao(i: Pick<Inscricao, "utm_source" | "utm_medium" | "fbclid" | "gclid" | "referrer_host">) {
  if (i.utm_source) return [i.utm_source, i.utm_medium].filter(Boolean).join(" / ");
  if (i.fbclid) return "Meta (anúncio)";
  if (i.gclid) return "Google (anúncio)";
  if (i.referrer_host) return i.referrer_host.replace(/^www\./, "");
  return "Direto";
}

// Brasileiro é guardado sem o 55; o wa.me precisa dele.
const linkWhatsapp = (digitos: string) =>
  `https://wa.me/${digitos.length === 10 || digitos.length === 11 ? "55" + digitos : digitos}`;

const csvCampo = (valor: string) => `"${valor.replace(/"/g, '""')}"`;

export default function Eventos() {
  const { user } = useAuth();
  const [eventoId, setEventoId] = useState<string | null>(null);
  const [busca, setBusca] = useState("");

  const eventos = useQuery({
    queryKey: ["eventos", user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("franquia_eventos")
        .select("id, titulo, inicio, local, whatsapp_grupo_url, inscricoes_abertas")
        .order("inicio", { ascending: false });
      if (error) throw error;
      return (data ?? []) as Evento[];
    },
  });

  // Sem escolha explícita, abre o evento mais recente.
  const evento = eventos.data?.find((e) => e.id === eventoId) ?? eventos.data?.[0] ?? null;

  const inscricoes = useQuery({
    queryKey: ["evento-inscricoes", user?.id, evento?.id],
    enabled: !!evento,
    queryFn: () =>
      todasPaginas<Inscricao>((de, ate) =>
        supabase
          .from("franquia_evento_inscricoes")
          .select("id, nome, whatsapp, whatsapp_digitos, email, utm_source, utm_medium, fbclid, gclid, referrer_host, created_at")
          .eq("evento_id", evento!.id)
          .order("created_at", { ascending: false })
          .range(de, ate),
      ),
  });

  const lista = useMemo(() => inscricoes.data ?? [], [inscricoes.data]);
  const visiveis = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    const termoDigitos = termo.replace(/\D/g, "");
    if (!termo) return lista;
    return lista.filter((i) =>
      i.nome.toLowerCase().includes(termo) ||
      (i.email ?? "").includes(termo) ||
      (termoDigitos.length >= 3 && i.whatsapp_digitos.includes(termoDigitos)));
  }, [lista, busca]);

  const resumo = useMemo(() => {
    const umDiaAtras = Date.now() - 24 * 3600 * 1000;
    const porOrigem = new Map<string, number>();
    for (const i of lista) porOrigem.set(origemInscricao(i), (porOrigem.get(origemInscricao(i)) ?? 0) + 1);
    return {
      total: lista.length,
      ultimas24h: lista.filter((i) => Date.parse(i.created_at) >= umDiaAtras).length,
      origens: [...porOrigem.entries()].sort((a, b) => b[1] - a[1]),
    };
  }, [lista]);

  async function copiarCsv() {
    const linhas = [
      ["Nome", "WhatsApp", "E-mail", "Origem", "Inscrito em"].map(csvCampo).join(";"),
      ...visiveis.map((i) =>
        [i.nome, i.whatsapp, i.email ?? "", origemInscricao(i), dataHora(i.created_at)].map(csvCampo).join(";")),
    ];
    try {
      await navigator.clipboard.writeText(linhas.join("\n"));
      toast.success(`${visiveis.length} inscrições copiadas. Cole numa planilha.`);
    } catch {
      toast.error("Não foi possível copiar. Verifique a permissão da área de transferência.");
    }
  }

  if (eventos.isLoading) {
    return <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;
  }
  if (eventos.isError) return <ErroCarregamento retry={() => void eventos.refetch()} />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Eventos e masterclasses</h1>
        <p className="text-sm text-muted-foreground">Inscrições das páginas de captura de cada evento, com a origem de cada uma.</p>
      </div>

      {!evento ? (
        <Card className="p-8 text-center text-muted-foreground">Nenhum evento cadastrado ainda.</Card>
      ) : (
        <>
          <Card className="p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1">
                {(eventos.data?.length ?? 0) > 1 ? (
                  <select aria-label="Evento" className={selectClass} value={evento.id} onChange={(e) => setEventoId(e.target.value)}>
                    {eventos.data!.map((e) => <option key={e.id} value={e.id}>{e.titulo}</option>)}
                  </select>
                ) : (
                  <h2 className="text-lg font-semibold">{evento.titulo}</h2>
                )}
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CalendarDays className="h-4 w-4" />
                  <span className="capitalize">{dataEvento(evento.inicio)}</span>
                  {evento.local && <span>· {evento.local}</span>}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={evento.inscricoes_abertas ? "default" : "outline"}>
                  {evento.inscricoes_abertas ? "Inscrições abertas" : "Inscrições encerradas"}
                </Badge>
                {evento.whatsapp_grupo_url && (
                  <Button asChild variant="outline" size="sm" className="gap-1.5">
                    <a href={evento.whatsapp_grupo_url} target="_blank" rel="noopener noreferrer">
                      Grupo do WhatsApp <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </Button>
                )}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg border p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Inscritos</p>
                <p className="text-3xl font-bold tabular-nums">{inscricoes.isLoading ? "…" : resumo.total}</p>
              </div>
              <div className="rounded-lg border p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Últimas 24 horas</p>
                <p className="text-3xl font-bold tabular-nums">{inscricoes.isLoading ? "…" : resumo.ultimas24h}</p>
              </div>
              <div className="rounded-lg border p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Por origem</p>
                {resumo.origens.length === 0 ? (
                  <p className="mt-1 text-sm text-muted-foreground">—</p>
                ) : (
                  <ul className="mt-1 space-y-0.5 text-sm">
                    {resumo.origens.slice(0, 4).map(([nome, qtd]) => (
                      <li key={nome} className="flex justify-between gap-3">
                        <span className="truncate">{nome}</span><span className="tabular-nums font-semibold">{qtd}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </Card>

          {inscricoes.isError ? (
            <ErroCarregamento retry={() => void inscricoes.refetch()} />
          ) : (
            <Card className="p-0 overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b p-4">
                <div className="relative w-full max-w-xs">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar nome, WhatsApp ou e-mail" className="pl-9" aria-label="Buscar inscrição" />
                </div>
                <Button variant="outline" size="sm" className="gap-1.5" onClick={() => void copiarCsv()} disabled={visiveis.length === 0}>
                  <ClipboardCopy className="h-3.5 w-3.5" /> Copiar lista ({visiveis.length})
                </Button>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Inscrito em</TableHead>
                      <TableHead>Nome</TableHead>
                      <TableHead>WhatsApp</TableHead>
                      <TableHead>E-mail</TableHead>
                      <TableHead>Origem</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {inscricoes.isLoading ? (
                      <TableRow><TableCell colSpan={5} className="py-10 text-center"><Loader2 className="mx-auto h-5 w-5 animate-spin text-muted-foreground" /></TableCell></TableRow>
                    ) : visiveis.length === 0 ? (
                      <TableRow><TableCell colSpan={5} className="py-10 text-center text-muted-foreground">
                        {lista.length === 0 ? "Nenhuma inscrição ainda." : "Nenhuma inscrição bate com a busca."}
                      </TableCell></TableRow>
                    ) : (
                      visiveis.map((i) => (
                        <TableRow key={i.id}>
                          <TableCell className="whitespace-nowrap tabular-nums text-muted-foreground">{dataHora(i.created_at)}</TableCell>
                          <TableCell className="font-medium">{i.nome}</TableCell>
                          <TableCell className="whitespace-nowrap">
                            <a href={linkWhatsapp(i.whatsapp_digitos)} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{i.whatsapp}</a>
                          </TableCell>
                          <TableCell className="text-muted-foreground">{i.email ?? "—"}</TableCell>
                          <TableCell><Badge variant="outline" className="font-normal">{origemInscricao(i)}</Badge></TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </Card>
          )}
        </>
      )}
    </div>
  );
}

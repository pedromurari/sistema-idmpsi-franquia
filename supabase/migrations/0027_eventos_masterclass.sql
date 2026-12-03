-- Eventos da franqueadora (masterclass, aula aberta, live) e as inscrições
-- vindas das páginas de captura de cada evento.
--
-- Por que tabela própria e não franquia_expansao_leads: quem se inscreve numa
-- masterclass é topo de funil (estudante, terapeuta em formação), não alguém
-- que pediu reunião pra comprar franquia. Misturar os dois incharia /expansao
-- com centenas de inscritos e estragaria qualquer taxa de conversão do funil
-- de venda de franquia. Quem sair do evento interessado preenche o formulário
-- de franquia e vira lead de expansão do jeito normal.
--
-- O link do grupo do WhatsApp mora aqui, não no HTML da página: a edge
-- function só devolve o link DEPOIS de gravar a inscrição. Assim ninguém pula
-- o cadastro lendo o código-fonte, e trocar de grupo (WhatsApp limita a 1024
-- membros) é um UPDATE, sem deploy de página.
begin;

create table public.franquia_eventos (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]{3,60}$'),
  titulo text not null check (length(btrim(titulo)) between 3 and 160),
  inicio timestamptz not null,
  local text check (local is null or length(local) between 2 and 120),
  whatsapp_grupo_url text check (whatsapp_grupo_url is null or whatsapp_grupo_url ~ '^https://chat\.whatsapp\.com/[A-Za-z0-9]{10,40}$'),
  inscricoes_abertas boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.franquia_evento_inscricoes (
  id uuid primary key default gen_random_uuid(),
  evento_id uuid not null references public.franquia_eventos(id),
  nome text not null check (length(btrim(nome)) between 2 and 160),
  whatsapp text not null check (length(whatsapp) between 8 and 30),
  -- Só dígitos (brasileiro sem o 55; estrangeiro com DDI, até 15 dígitos
  -- do E.164 -- a IDM tem público em Portugal e Angola). É a chave de "mesma
  -- pessoa" no evento: quem se inscreve de novo (perdeu o link do grupo,
  -- clicou duas vezes) não vira linha duplicada nem conversão dobrada no Meta.
  whatsapp_digitos text not null check (whatsapp_digitos ~ '^\d{8,15}$'),
  email text check (email is null or length(email) between 3 and 254),
  utm_source text check (utm_source is null or length(utm_source) between 1 and 120),
  utm_medium text check (utm_medium is null or length(utm_medium) between 1 and 120),
  utm_campaign text check (utm_campaign is null or length(utm_campaign) between 1 and 160),
  utm_content text check (utm_content is null or length(utm_content) between 1 and 160),
  utm_term text check (utm_term is null or length(utm_term) between 1 and 160),
  fbclid text check (fbclid is null or length(fbclid) between 1 and 255),
  gclid text check (gclid is null or length(gclid) between 1 and 255),
  referrer_host text check (referrer_host is null or length(referrer_host) between 1 and 255),
  landing_path text check (landing_path is null or length(landing_path) between 1 and 255),
  dados_extras jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  unique (evento_id, whatsapp_digitos)
);

create index franquia_evento_inscricoes_por_evento
  on public.franquia_evento_inscricoes(evento_id, created_at desc);

-- Leitura só pro ADM da franqueadora. Escrita só pela edge function
-- (service_role), igual a captura de franquia: o navegador do visitante nunca
-- fala com a tabela direto.
alter table public.franquia_eventos enable row level security;
alter table public.franquia_evento_inscricoes enable row level security;
revoke all on public.franquia_eventos from public, anon, authenticated;
revoke all on public.franquia_evento_inscricoes from public, anon, authenticated;
grant select on public.franquia_eventos to authenticated;
grant select on public.franquia_evento_inscricoes to authenticated;
create policy "adm le eventos" on public.franquia_eventos
  for select to authenticated using (public.franquia_is_franqueador());
create policy "adm le inscricoes de eventos" on public.franquia_evento_inscricoes
  for select to authenticated using (public.franquia_is_franqueador());

-- Primeiro evento. 20h de Brasília (-03, sem horário de verão desde 2019).
insert into public.franquia_eventos (slug, titulo, inicio, local, whatsapp_grupo_url)
values ('masterclass-alem-do-consultorio', 'Masterclass Além do Consultório',
  '2026-12-10 20:00:00-03', 'Google Meet', 'https://chat.whatsapp.com/BgxI0UyxqYP18tp1WPxLCb');

commit;

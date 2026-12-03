-- Grants da edge function `inscricao-evento` nas tabelas da 0027.
--
-- Neste projeto o `service_role` NÃO recebe privilégio automático em tabela
-- nova (os default privileges foram enxugados -- ver 0004): só REFERENCES,
-- TRIGGER e TRUNCATE. A 0027 deu leitura pro portal (`authenticated`) mas
-- nada pro servidor, e a primeira inscrição de teste voltou 503. Mesmo padrão
-- de `franquia_expansao_leads`, que tem INSERT explícito pro service_role.
--
-- Mínimo necessário: ler o evento (link do grupo, se está aberto) e gravar a
-- inscrição. SELECT na inscrição é pro RETURNING do upsert -- é como a
-- função sabe se a inscrição é nova ou reinscrição. Sem UPDATE nem DELETE.
grant select on public.franquia_eventos to service_role;
grant select, insert on public.franquia_evento_inscricoes to service_role;

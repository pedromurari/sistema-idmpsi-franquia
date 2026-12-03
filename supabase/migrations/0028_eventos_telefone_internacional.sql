-- Aplicada no remoto logo depois da 0027, que tinha saído com teto de 13
-- dígitos no telefone e recusaria número internacional (a IDM tem público em
-- Portugal e Angola; E.164 vai até 15). O arquivo 0027 já foi corrigido na
-- origem, então rodar as duas em sequência num banco novo dá no mesmo; esta
-- existe só pra o histórico local bater com o do projeto remoto.
alter table public.franquia_evento_inscricoes
  drop constraint franquia_evento_inscricoes_whatsapp_digitos_check,
  add constraint franquia_evento_inscricoes_whatsapp_digitos_check check (whatsapp_digitos ~ '^\d{8,15}$');

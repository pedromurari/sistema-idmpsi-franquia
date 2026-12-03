import { test } from "node:test";
import assert from "node:assert/strict";
import { digitosWhatsapp, validarInscricao } from "../supabase/functions/inscricao-evento/validacao.ts";

const base = {
  evento: "masterclass-alem-do-consultorio", nome: "  Ana Souza ", whatsapp: "(11) 99999-0000",
  email: " ANA@EXAMPLE.TEST ", consentimento: true,
};

test("inscrição em evento aceita contato, consentimento e normaliza", () => {
  const valido = validarInscricao({ ...base, fase: "convertido", origem: "manual" });
  assert.equal(valido.nome, "Ana Souza");
  assert.equal(valido.email, "ana@example.test");
  assert.equal(valido.whatsappDigitos, "11999990000");
  assert.equal("fase" in valido, false);
  assert.equal("origem" in valido, false);
});

test("inscrição exige WhatsApp, consentimento e evento válido; barra bot", () => {
  for (const alteracao of [
    { whatsapp: "" }, { whatsapp: "123" }, { consentimento: false }, { empresa: "bot" },
    { nome: "A" }, { evento: "../franquias" }, { evento: "" }, { email: "nao-e-email" },
  ]) {
    assert.throws(() => validarInscricao({ ...base, ...alteracao }), JSON.stringify(alteracao));
  }
  // E-mail é opcional no servidor (a página pede, mas o grupo só precisa do WhatsApp).
  assert.equal(validarInscricao({ ...base, email: "" }).email, null);
});

test("mesmo brasileiro com ou sem 55 vira a mesma chave; estrangeiro mantém DDI", () => {
  assert.equal(digitosWhatsapp("+55 (11) 99999-0000"), "11999990000");
  assert.equal(digitosWhatsapp("11 99999-0000"), "11999990000");
  assert.equal(digitosWhatsapp("55 11 3333-0000"), "1133330000");
  assert.equal(digitosWhatsapp("+351 912 345 678"), "351912345678");
  assert.equal(digitosWhatsapp("+244 923 456 789"), "244923456789");
});

test("atribuição e rastreamento estranhos são cortados ou ignorados, nunca derrubam", () => {
  const valido = validarInscricao({ ...base, utmSource: 42, eventId: "<script>", fbclid: "x".repeat(400),
    utmCampaign: " masterclass-1012 " });
  assert.equal(valido.utmSource, null);
  assert.equal(valido.eventId, null);
  assert.equal(valido.fbclid?.length, 255);
  assert.equal(valido.utmCampaign, "masterclass-1012");
});

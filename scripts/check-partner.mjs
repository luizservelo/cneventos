#!/usr/bin/env node
/** Testa a montagem da mensagem de WhatsApp do formulário Seja Parceiro. */
import assert from 'node:assert/strict';
import { buildPartnerMessage, partnerWhatsappLink, PARTNER_CATEGORIES } from '../src/lib/partner.ts';

const input = {
  name: ' Ana & Cia ',
  company: '   ',
  category: 'Flores',
  city: 'Curitiba',
  portfolio: '@ana#flores',
  howYouWork: 'Linha 1\nLinha 2 🌸',
};

const msg = buildPartnerMessage(input);
assert.ok(msg.startsWith('Olá, Camilli! Sou fornecedor e quero ser parceiro da CN.'), 'abertura');
assert.ok(msg.includes('*Nome:* Ana & Cia\n') || msg.endsWith('*Nome:* Ana & Cia'), 'nome com trim');
assert.ok(!msg.includes('*Empresa:*'), 'campo vazio omitido');
assert.ok(!msg.includes('*Tempo de mercado:*'), 'campo ausente omitido');
assert.ok(msg.includes('*Categoria:* Flores'));
assert.ok(msg.includes('*Cidade/região:* Curitiba'));
assert.ok(msg.includes('*Instagram/portfólio:* @ana#flores'));
assert.ok(msg.includes('*Como trabalho:* Linha 1\nLinha 2 🌸'));

const url = partnerWhatsappLink(input, '5541997554452');
assert.ok(url.startsWith('https://wa.me/5541997554452?text='), 'prefixo wa.me');
assert.equal(decodeURIComponent(url.split('text=')[1]), msg, 'roundtrip do encoding');
assert.ok(!url.includes('#') && !url.includes('&C'), 'caracteres especiais codificados');

assert.deepEqual(PARTNER_CATEGORIES, [
  'Fotografia', 'Filmagem', 'Buffet', 'Decoração', 'Flores', 'Doces e bolo', 'Música / DJ / Banda',
  'Espaço / Local', 'Beleza (make e cabelo)', 'Convites / Papelaria', 'Iluminação / Estrutura', 'Outro',
]);

console.log('check-partner: OK');

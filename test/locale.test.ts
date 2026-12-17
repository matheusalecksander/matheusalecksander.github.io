import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pickLocale } from '../src/i18n/locale.ts';

test('escolha salva vence o navegador', () => assert.equal(pickLocale('pt', ['en-US']), 'pt'));
test('usa o primeiro idioma suportado do navegador', () => assert.equal(pickLocale(null, ['fr-FR', 'pt-BR', 'en']), 'pt'));
test('ignora valor salvo inválido', () => assert.equal(pickLocale('es', ['en-GB']), 'en'));
test('sem idioma suportado cai no inglês', () => assert.equal(pickLocale(null, ['de', 'ja']), 'en'));
test('lista vazia cai no inglês', () => assert.equal(pickLocale(null, []), 'en'));

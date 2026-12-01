import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  getInitials,
  normalizeSiteData,
  resolveAbsoluteUrl,
  resolveAsset,
  sanitizeLocalAssetPath,
  withBase,
} from '../src/lib/normalize.ts';

const clienteRaw = JSON.parse(
  readFileSync(new URL('../src/data/cliente.json', import.meta.url), 'utf8'),
);
const togglesRaw = JSON.parse(
  readFileSync(new URL('../src/data/toggles.json', import.meta.url), 'utf8'),
);

// Cenário 1: Autoescola Objetiva (dados reais + placeholders filtrados)
const auto = normalizeSiteData(clienteRaw, togglesRaw, '/autoescola-objetiva/');
assert.equal(auto.site.negocio.cnpj, '');
assert.equal(auto.site.contato.mapa_embed_url, '');
assert.equal(auto.site.depoimentos.itens.length, 0);
assert.equal(auto.site.depoimentos.nota_media, '5.0');
assert.equal(auto.site.depoimentos.total_avaliacoes, '131');
assert.equal(auto.toggles.convenios, false);
assert.equal(auto.toggles.depoimentos, true);
assert.equal(auto.toggles.hero_imagem, true);
assert.equal(auto.site.midia.logo_iniciais, 'AO');
assert.equal(auto.site.midia.hero_imagem, 'media/hero-autoescola.webp');
assert.equal(
  auto.site.seo.og_image_url,
  'https://denilson48mgok-oss.github.io/autoescola-objetiva/media/og-cover.png',
);
assert.equal(auto.schemaOrg['@type'], 'DrivingSchool');
assert.equal(withBase('/autoescola-objetiva/', 'privacidade'), '/autoescola-objetiva/privacidade');
assert.equal(withBase('/', 'privacidade'), '/privacidade');
assert.equal(withBase('/autoescola-objetiva/', '#servicos'), '/autoescola-objetiva/#servicos');
assert.equal(resolveAsset('/', 'media/logo.svg'), '/media/logo.svg');
assert.equal(
  resolveAsset('/autoescola-objetiva/', '/media/logo.svg'),
  '/autoescola-objetiva/media/logo.svg',
);
assert.equal(getInitials('Clínica de Saúde Vida'), 'CS');
assert.equal(getInitials('Objetiva'), 'OB');
assert.equal(sanitizeLocalAssetPath('https://images.unsplash.com/photo-123'), '');
assert.equal(sanitizeLocalAssetPath('//cdn.exemplo.com/img.png'), '');
assert.equal(sanitizeLocalAssetPath('media/logo.svg'), 'media/logo.svg');
assert.equal(
  resolveAbsoluteUrl('https://denilson48mgok-oss.github.io/autoescola-objetiva', 'og-cover.png'),
  'https://denilson48mgok-oss.github.io/autoescola-objetiva/og-cover.png',
);

// Cenário 2: Advocacia (LegalService) bloqueia depoimentos/convenios e exige aviso OAB
const legal = normalizeSiteData(
  {
    schema_org: { type: 'LegalService', areaServed: 'Perdizes/MG' },
    negocio: { nome: 'Escritório Silva', registro_profissional: 'OAB/MG 123456' },
    convenios: ['Plano X'],
    depoimentos: {
      nota_media: '5.0',
      total_avaliacoes: '40',
      itens: [{ autor: 'Maria', texto: 'Excelente atendimento.' }],
    },
  },
  { convenios: true, depoimentos: true },
  '/',
);
assert.equal(legal.toggles.depoimentos, false);
assert.equal(legal.toggles.convenios, false);
assert.match(legal.site.negocio.rodape_aviso, /Provimento 205\/2021/);
assert.equal(legal.schemaOrg.aggregateRating, undefined);

// Cenário 3: Clínica (MedicalClinic) com convênios e 3 campos de pré-triagem
const clinic = normalizeSiteData(
  {
    schema_org: { type: 'MedicalClinic', areaServed: 'Curitiba - PR' },
    negocio: { nome: 'Clínica Vida' },
    contato: { whatsapp_numero: '5541999999999' },
    convenios: ['Unimed', 'Bradesco'],
    pre_triagem: {
      campos: {
        especialidade: ['Cardiologia', 'Clínica Geral'],
        atendimento: ['Particular', 'Convênio'],
        turno: ['Manhã', 'Tarde'],
      },
    },
  },
  { convenios: true, pre_triagem_whatsapp: true },
  '/',
);
assert.equal(clinic.toggles.convenios, true);
assert.equal(clinic.site.pre_triagem.campos.length, 3);
assert.equal(clinic.toggles.pre_triagem_whatsapp, true);

// Cenário 4: JSON quase vazio não lança erro e desliga seções vazias
const empty = normalizeSiteData({}, {}, '/');
const minimal = normalizeSiteData({ negocio: { nome: 'Teste' } }, {
  hero_imagem: true,
  barra_autoridade: true,
  sobre: true,
  servicos: true,
  convenios: true,
  pre_triagem_whatsapp: true,
  depoimentos: true,
  faq: true,
  mapa: true,
});

for (const result of [empty, minimal]) {
  assert.equal(result.toggles.hero_imagem, false);
  assert.equal(result.toggles.barra_autoridade, false);
  assert.equal(result.toggles.sobre, false);
  assert.equal(result.toggles.servicos, false);
  assert.equal(result.toggles.convenios, false);
  assert.equal(result.toggles.pre_triagem_whatsapp, false);
  assert.equal(result.toggles.depoimentos, false);
  assert.equal(result.toggles.faq, false);
  assert.equal(result.toggles.mapa, false);
}

// Cenário 5: Mídia vazia ou URL externa em midia.logo / midia.hero_imagem são rejeitadas
const noHeroImg = normalizeSiteData(
  { negocio: { nome: 'Auto Teste' }, midia: { hero_imagem: '' } },
  { hero_imagem: true },
  '/',
);
assert.equal(noHeroImg.toggles.hero_imagem, false);

const externalMedia = normalizeSiteData(
  {
    negocio: { nome: 'Auto Teste' },
    midia: {
      logo: 'https://images.unsplash.com/photo-123',
      hero_imagem: 'https://images.unsplash.com/photo-123',
    },
  },
  { hero_imagem: true },
  '/',
);
assert.equal(externalMedia.site.midia.logo, '');
assert.equal(externalMedia.site.midia.hero_imagem, '');
assert.equal(externalMedia.toggles.hero_imagem, false);

console.log('check-template: todos os 5 cenarios validados com sucesso.');

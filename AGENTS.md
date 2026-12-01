# AGENTS.md — Playbook de Execução para Sites Institucionais (Astro Puro)

Este arquivo define as regras obrigatórias, a arquitetura técnica, as skills de design e o fluxo de trabalho para criar sites institucionais rápidos, modulares e sob medida para negócios locais (clínicas, escritórios de advocacia e autoescolas), com deploy estático no GitHub Pages ou Cloudflare Pages.

---

## 1. Stack e Restrições Técnicas (Invioláveis)

- **Framework:** Astro puro em modo estático (SSG).
- **Estilização:** CSS moderno nativo com Design Tokens centralizados em `src/styles/tokens.css` e estilos escopados por componente `.astro`.
- **Zero Frameworks de Cliente:** **NÃO** instalar React, Vue, Svelte, Tailwind CSS, Bootstrap ou bibliotecas de UI externas.
- **Zero JS Desnecessário:** O build em `dist/` deve gerar HTML e CSS 100% estáticos. Interações simples (como FAQ) devem usar elementos nativos do HTML (`<details>` e `<summary>`).
- **SEO & WhatsApp Preview:** Todas as meta tags de título, descrição e Open Graph (`og:title`, `og:description`, `og:image`) devem ser renderizadas estaticamente no HTML final para garantir preview perfeito ao compartilhar o link no WhatsApp.
- **Trava de Escopo:** Não criar backend, banco de dados, login, carrinho de compras ou integrações complexas de agenda. Toda conversão principal deve apontar para o WhatsApp oficial do cliente com mensagem pré-preenchida (`https://wa.me/...`).
- **Links de âncora (Single Page):** Nunca usar barra inicial (`href="/#secao"`) em links internos de seção. Usar sempre âncoras relativas (`href="#secao"`) ou prefixadas com `import.meta.env.BASE_URL` para compatibilidade com subpastas no GitHub Pages.
---

## 2. Instalação e Configuração das Skills Obrigatórias

Antes de iniciar qualquer etapa de direção de arte ou estilização, o agente deve verificar se as duas skills abaixo estão instaladas no ambiente (`npx skills list` ou diretório de skills do agente). Caso não estejam presentes, **instale-as antes de prosseguir**.

### Pré-requisitos de Ambiente
- **Node.js 22+** (exigido pelos scripts da `taste-skill`).
- **Google Chrome, Microsoft Edge ou Chromium** instalado localmente (usado pelo inspetor visual da `taste-skill`; configurar `CHROME_PATH` se estiver em caminho não padrão).

### 2.1. Skill `frontend-design` (Anthropic)
Responsável pela estruturação de design tokens, tipografia intencional, composição limpa e prevenção de layouts genéricos de IA.

- **Instalação via Skills CLI (recomendado — compatível com Claude Code, Codex, Cursor, Gemini CLI e outros):**
  ```bash
  npx skills add anthropics/skills --skill frontend-design
  ```
- **Alternativa no Claude Code (plugin):**
  ```text
  /plugin marketplace add anthropics/skills
  ```

### 2.2. Skill `design-taste-frontend` (Taste Skill — Leonxlnx)
Responsável pela direção de arte, curadoria de fotografias reais/placeholders licenciados, refinamento estético e inspeção visual automatizada em navegador real (desktop e mobile).

- **Instalação via Skills CLI (recomendado):**
  ```bash
  npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"
  ```
- **Alternativa no Claude Code (plugin):**
  ```text
  /plugin marketplace add Leonxlnx/taste-skill
  /plugin install taste-skill@taste-skill
  ```
- **Alternativa no Codex (plugin):**
  ```bash
  codex plugin marketplace add Leonxlnx/taste-skill
  codex plugin add taste-skill@taste-skill
  ```

---

## 3. Como Orquestrar as Duas Skills Sem Conflito

1. **Não substituir o Astro:** Ambas as skills devem operar **dentro** do projeto Astro existente, preservando a arquitetura modular de `src/data/`, `src/components/` e `src/styles/tokens.css`.
2. **Papel da `frontend-design`:** Definir primeiro um plano enxuto de tokens (4 a 6 cores hex nomeadas, par tipográfico com papéis claros, espaçamento e hierarquia de leitura) e revisar clareza do copy.
3. **Papel da `design-taste-frontend` (Taste Skill):**
   - Ao rodar a direção de arte para clientes locais, usar sempre o tipo de página `service` ou `place` (nunca `software`, `tech` ou `gaming`).
   - **Proibido usar shaders ou WebGL** em sites de clínicas, advogados ou autoescolas. Manter páginas calmas, baseadas em fotografia real, tipografia forte e cores sólidas.
   - Usar a etapa de inspeção em navegador real (mobile e desktop) para detectar desalinhamentos, quebras de texto, contraste fraco ou botões fora da dobra.
   - Caso o cliente ainda não tenha enviado fotos próprias, utilizar fotos licenciadas/stand-ins claramente sinalizados como rascunho de prévia e nunca apresentá-los como se fossem a sala ou equipe real do cliente sem aviso.

---

## 4. Estrutura Oficial do Repositório

```text
template-agencia/
├── .github/workflows/deploy.yml   # Build e deploy automático no GitHub Pages
├── AGENTS.md                      # Este arquivo de regras
├── astro.config.mjs               # Configuração estática (site e base)
└── src/
    ├── data/
    │   ├── cliente.json           # Única fonte de dados e textos do negócio
    │   └── toggles.json           # Liga/desliga de seções (true/false)
    ├── styles/
    │   ├── reset.css              # Reset mínimo e acessibilidade
    │   └── tokens.css             # Paleta, tipografia, raios, bordas e espaçamentos
    ├── components/
    │   ├── Header.astro
    │   ├── Hero.astro
    │   ├── Autoridade.astro
    │   ├── Sobre.astro
    │   ├── Servicos.astro
    │   ├── Convenios.astro
    │   ├── Depoimentos.astro
    │   ├── Faq.astro
    │   ├── Mapa.astro
    │   └── Footer.astro
    └── pages/
        ├── index.astro            # Renderiza os componentes condicionalmente via toggles.json
        └── privacidade.astro      # Página padrão de conformidade com a LGPD
```

### Regras do Contrato Modular (Trilho Seguro)
- **Regra 1 — Dados Primeiro:** Antes de alterar qualquer CSS ou componente visual, preencha completamente `src/data/cliente.json` e `src/data/toggles.json` com as informações reais do briefing.
- **Regra 2 — Lógica Intocável:** Ao aplicar melhorias estéticas com as skills de design, edite **apenas** `src/styles/tokens.css` e o bloco `<style>` (ou marcação visual interna) dos componentes `.astro`. **Nunca** remova ou quebre a leitura dinâmica de `cliente.json` e `toggles.json`.
- **Regra 3 — Renderização Limpa:** Se uma seção estiver marcada como `false` em `toggles.json`, ela **não** deve ser renderizada no HTML final (nem ocultada com `display: none`).

---

## 5. Diretrizes Anti-Clichê de IA (Obrigatório)

Evite rigorosamente os vícios visuais comuns em páginas geradas por IA:
- Proibido usar gradientes roxos/neon, fundos escuros genéricos tipo "SaaS futurista", glassmorphism excessivo ou sombras pesadas.
- Proibido destacar uma única palavra aleatória do título em itálico ou cor diferente sem justificativa editorial.
- Proibido empilhar "etiquetas" em CAIXA ALTA (eyebrow badges) acima de todo título de seção.
- Proibido usar copy genérico e inflado (*"Soluções inovadoras de excelência para transformar sua jornada"*). Escreva como um humano real falando com um morador da cidade: direto, claro e específico.
- Priorize contraste acessível (WCAG AA mínimo), carregamento instantâneo em 4G móvel, margens laterais consistentes e um único botão de ação principal claro por dobra.

---

## 6. Direção de Arte e Conformidade por Nicho

### 6.1. Advocacia e Escritórios Jurídicos
- **Conformidade OAB (Provimento 205/2021):** É estritamente proibido incluir promessas de ganho de causa, linguagem apelativa, sensacionalismo, descontos, "consulta grátis" ou captação mercantilista. O tom deve ser estritamente informativo e institucional.
- **Visual:** Direção editorial sóbria. Títulos em tipografia serifada clássica com corpo em sans-serif limpa. Paleta fechada (azul-marinho profundo, verde-musgo ou grafite) com detalhe discreto em dourado fosco ou terracota.
- **Toggles padrão:** `convenios: false`, `barra_autoridade: true`, `sobre: true`, `servicos: true`, `faq: true`, `mapa: true`.
- **Obrigatório no rodapé:** Número da OAB (ex.: `OAB/MG ...`), endereço e horário.

### 6.2. Clínicas, Médicos e Dentistas
- **Visual:** Sensação de higiene, acolhimento, clareza e confiança. Fundos claros (off-white, branco quente), acentos suaves (verde-sálvia, azul-sereno ou bege mineral) e cantos levemente arredondados.
- **Toggles padrão:** `convenios: true`, `sobre: true`, `servicos: true`, `depoimentos: true`, `faq: true`, `mapa: true`.
- **Obrigatório no rodapé:** Registro profissional responsável (CRM, CRO ou RT), CNPJ, endereço e horário de funcionamento.

### 6.3. Autoescolas (CFC)
- **Visual:** Dinâmico, objetivo e de alto contraste. Tipografia geométrica forte e leitura imediata no celular.
- **Conteúdo:** Destacar claramente as categorias atendidas (A, B, adição, mudança de categoria, reciclagem) e um passo a passo simples até a CNH, com CTA direto para simulação no WhatsApp.
- **Toggles padrão:** `convenios: false`, `barra_autoridade: true`, `servicos: true`, `faq: true`, `mapa: true`.
- **Obrigatório no rodapé:** Credenciamento Detran, CNPJ, endereço e horário.

## Regra de Depoimentos e Prova Social (Google Reviews)
- Controlada pela chave `"depoimentos": true | false` em `src/data/toggles.json`.
- **Bloqueio obrigatório para Advocacia:** Se o nicho for `LegalService` (advogados/escritórios), definir obrigatoriamente `"depoimentos": false` em conformidade com o Provimento 205/2021 da OAB.
- **Implementação estática:** Nunca usar widgets externos (`<iframe>` de terceiros) ou chamadas à Google Places API em tempo de execução. Os depoimentos devem ser lidos exclusivamente de `src/data/cliente.json` (`depoimentos.itens`), exibindo a nota média, o total de avaliações e um link externo direto para a ficha oficial no Google Maps.

## Regra de Imagens, Logo e Mídia no Hero
- **Armazenamento obrigatório:** Todos os arquivos de imagem devem residir exclusivamente em `public/media/` (preferencialmente `.webp`, `.png` ou `.svg`).
- **Proibição de URLs externas:** Nunca inserir links externos (Unsplash, Pexels, Google Drive, Instagram CDN) no código ou no `cliente.json`.
- **Resolução de caminho (Subpasta GitHub Pages):** Nunca usar caminhos iniciados com `/` diretamente no `src` da tag `<img>`. Sempre resolver caminhos vindos de `cliente.json` usando helper baseado em `import.meta.env.BASE_URL`:
  `const resolveAsset = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;`
- **Fallback obrigatório de Logo (`Header.astro` e `Footer.astro`):**
  - Se `midia.logo` estiver preenchido, renderizar `<img>` com `height: 44px; width: auto; object-fit: contain;`. Se `midia.logo_fundo_claro` for `true` e o fundo do header for escuro, envolver em container com `background: #ffffff; padding: 6px 12px; border-radius: 6px;`.
  - Se `midia.logo` estiver vazio (`""`), renderizar fallback tipográfico elegante (monograma com 2 iniciais em destaque + `negocio.nome`), sem exibir ícone de imagem quebrada.
- **Comportamento do Hero (`Hero.astro`):**
  - Somente renderizar a coluna de imagem se `toggles.hero_imagem === true` E `midia.hero_imagem` não estiver vazio. Caso contrário, aplicar layout de coluna única de alto impacto.
  - A imagem principal do Hero deve usar obrigatoriamente `loading="eager"`, `fetchpriority="high"`, atributos `width` e `height` explícitos e `object-fit: cover` para máxima pontuação no Core Web Vitals.

  - **Contrato imutável de `src/styles/tokens.css`:** Nunca renomear, remover ou adicionar variáveis de espaçamento (`--space-1` a `--space-6`, `--gutter`), tipografia ou cores base (`--color-ink*`, `--color-dark*`, `--color-border*`, `--color-accent*`, `--color-cta*`). Para adaptar a identidade visual de um cliente, alterar exclusivamente os valores hexadecimais e famílias tipográficas das chaves já existentes.
  - **Paleta Editorial de Conversão:** Não utilizar verde genérico para botões de WhatsApp quando conflitar com a cor primária da marca. Usar `--color-cta` alinhado ao tom escuro principal (`--color-dark`) nas seções claras e destacar os botões de ação sobre fundos escuros com `--color-accent`.
---

## 7. Regra de Pré-Triagem (WhatsApp Estruturado)

- Controlada pela chave `"pre_triagem_whatsapp": true | false` em `src/data/toggles.json`.
- **Proibido backend ou banco de dados:** A pré-triagem deve usar exclusivamente um `<script>` nativo (Vanilla JS) no componente `PreTriagem.astro` para montar a URL `https://wa.me/{whatsapp_numero}?text={mensagem_codificada}` e abrir em nova aba.
- **Zero armazenamento de dados:** Nunca salvar dados em LocalStorage, cookies ou endpoints externos (conformidade LGPD).
- **Campos configuráveis via `src/data/cliente.json` conforme o nicho:**
  - **Clínicas:** Especialidade/Procedimento + Particular ou Convênio + Turno preferido (Manhã/Tarde).
  - **Autoescolas:** Objetivo (1ª Habilitação A/B/AB, Adição, Reciclagem) + Turno das aulas.
  - **Advocacia:** Apenas área de interesse + preferência de atendimento (Presencial/Online), sem coletar relatos sensíveis ou prometer resultado (Provimento 205/2021 da OAB).

---
## 8. Regra de SEO Local e Descoberta por IAs (GEO)
Todo projeto gerado a partir do template deve conter os três pilares abaixo, sempre alimentados dinamicamente por `src/data/cliente.json` (nunca deixar URLs ou dados chumbados de outro cliente):

1. **`robots.txt` (gerado via `src/pages/robots.txt.ts`):**
   - Permitir rastreamento completo (`Allow: /`) para buscadores tradicionais e bots de busca por IA (`User-agent: *`, além de liberar explicitamente `OAI-SearchBot`, `GPTBot`, `ClaudeBot`, `PerplexityBot` e `Google-Extended`).
   - Incluir a diretiva `Sitemap: {seo.url_site}/sitemap-index.xml`.

2. **`llms.txt` (gerado via `src/pages/llms.txt.ts`):**
   - Gerar um resumo em Markdown limpo na raiz (`/llms.txt`) contendo:
     - `# {negocio.nome}` e resumo de 1 linha (`> {seo.descricao}`).
     - Seção `## Serviços / Áreas de Atuação` listando os itens de `cliente.json`.
     - Seção `## Informações Locais e Contato` com endereço completo, cidade/UF, horário de atendimento, CNPJ, registro profissional (OAB/CRM/CRO/Detran) e link oficial do WhatsApp.
     - Seção `## Perguntas Frequentes` (se `faq: true` em `toggles.json`).

3. **Dados Estruturados JSON-LD (no `<head>` de `index.astro`):**
   - Injetar um bloco `<script type="application/ld+json">` válido seguindo o padrão Schema.org.
   - Selecionar o `@type` exato conforme o nicho do cliente:
     - Clínicas médicas: `MedicalClinic`
     - Odontologia: `Dentist`
     - Advocacia: `LegalService`
     - Autoescolas: `DrivingSchool`
   - Preencher obrigatoriamente `name`, `url`, `telephone`, `address` (com `addressLocality` e `addressRegion`), `openingHours` e `areaServed`.

## 9. Fluxo Padrão de Execução por Cliente

Sempre que receber um novo briefing, execute rigorosamente nesta ordem:

1. **Verificar Skills:** Confirmar que `frontend-design` e `design-taste-frontend` estão instaladas; se não estiverem, executar os comandos da Seção 2.
2. **Configurar Dados e Módulos:**
   - Preencher `src/data/cliente.json` com nome, especialidades, cidade, WhatsApp, endereço, horário, registro profissional, CNPJ, serviços e FAQ realistas.
   - Definir `src/data/toggles.json` de acordo com o nicho e os materiais disponíveis.
3. **Planejar e Aplicar Design (`frontend-design` + `taste-skill`):**
   - Definir a direção estética do nicho e atualizar `src/styles/tokens.css`.
   - Refinar o ritmo visual, espaçamentos e hierarquia dos componentes `.astro` sem quebrar o vínculo com os JSONs.
4. **Build e Inspeção em Navegador:**
   - Rodar `npm run build` e verificar zero erros.
   - Subir preview local (`npm run preview`) e inspecionar em viewport **mobile (390px)** e **desktop (1440px)** usando o inspetor da `design-taste-frontend` para corrigir qualquer defeito visual.
5. **Checklist Final de Entrega:**
   - [ ] Todas as seções com `false` em `toggles.json` foram omitidas do HTML final.
   - [ ] Botão principal de WhatsApp abre link `wa.me` válido com mensagem pré-preenchida codificada.
   - [ ] Meta tags SEO e Open Graph (`og:title`, `og:description`) refletem os dados reais do cliente.
   - [ ] Rodapé exibe CNPJ, endereço, horário, registro profissional (OAB/CRM/CRO/Detran) e link para `/privacidade`.
   - [ ] Layout responsivo sem rolagem horizontal no celular e sem clichês visuais de IA.
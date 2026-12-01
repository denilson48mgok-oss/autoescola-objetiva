export interface NicheConfig {
  isLegal: boolean;
  servicosTitulo: string;
  contatoLabel: string;
  ctaPadrao: string;
  localLabel: string;
  registroLabel: string;
}

export interface LocalityRegion {
  locality: string;
  region: string;
}

export interface AutoridadeItem {
  destaque: string;
  legenda: string;
}

export interface ServicoItem {
  titulo: string;
  descricao: string;
}

export interface ServicosDestaque {
  titulo: string;
  descricao: string;
  itens: ServicoItem[];
}

export interface DepoimentoItem {
  autor: string;
  texto: string;
}

export interface PreTriagemCampo {
  id: string;
  label: string;
  opcoes: string[];
}

export interface FaqItem {
  pergunta: string;
  resposta: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface NormalizedToggles {
  hero_imagem: boolean;
  barra_autoridade: boolean;
  sobre: boolean;
  servicos: boolean;
  convenios: boolean;
  pre_triagem_whatsapp: boolean;
  depoimentos: boolean;
  faq: boolean;
  mapa: boolean;
}

export interface NormalizedSite {
  schema_org: {
    type: string;
    priceRange: string;
    areaServed: string;
  };
  negocio: {
    nome: string;
    nome_oficial: string;
    slogan: string;
    registro_profissional: string;
    cnpj: string;
    anos_experiencia: string;
    rodape_aviso: string;
  };
  contato: {
    whatsapp_numero: string;
    whatsapp_mensagem: string;
    whatsapp_url: string;
    telefone_exibicao: string;
    email: string;
    endereco: string;
    cep: string;
    horario: string;
    horario_schema: string;
    mapa_embed_url: string;
    mapa_link_url: string;
  };
  seo: {
    titulo: string;
    descricao: string;
    url_site: string;
    og_image: string;
    og_image_url: string;
  };
  hero: {
    titulo: string;
    subtitulo: string;
    cta_texto: string;
  };
  midia: {
    logo: string;
    logo_alt: string;
    logo_fundo_claro: boolean;
    logo_iniciais: string;
    hero_imagem: string;
    hero_alt: string;
    hero_credito: string;
  };
  autoridade: AutoridadeItem[];
  sobre: {
    titulo: string;
    paragrafos: string[];
    diferenciais: string[];
  };
  servicos_destaque: ServicosDestaque | null;
  servicos_titulo: string;
  servicos: ServicoItem[];
  convenios: string[];
  depoimentos: {
    nota_media: string;
    total_avaliacoes: string;
    link_google_maps: string;
    itens: DepoimentoItem[];
  };
  pre_triagem: {
    titulo: string;
    subtitulo: string;
    campos: PreTriagemCampo[];
    template_mensagem: string;
  };
  faq: FaqItem[];
  privacidade: {
    tratamento: string;
  };
}

export interface NormalizedSiteData {
  site: NormalizedSite;
  toggles: NormalizedToggles;
  navItems: NavItem[];
  schemaOrg: Record<string, unknown>;
  niche: NicheConfig;
}

const PLACEHOLDER_PATTERNS = [
  /^(COLE_AQUI|COPIAR_|PREENCHER_|INSIRA_)/i,
  /^0{2}\.0{3}\.0{3}\/0{3}[01]-0{2}$/,
  /^(exemplo|placeholder|lorem ipsum)/i,
];

const FIELD_LABELS: Record<string, string> = {
  objetivo: 'Objetivo',
  turno: 'Turno preferido',
  especialidade: 'Especialidade / Procedimento',
  atendimento: 'Tipo de atendimento',
  area: 'Área de interesse',
  modalidade: 'Preferência de atendimento',
};

const DEFAULT_PRIVACY_GENERAL =
  'Eventuais informações compartilhadas voluntariamente pelo visitante por meio do WhatsApp são tratadas exclusivamente para atendimento inicial, esclarecimento de dúvidas e prestação dos serviços solicitados, em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).';

const DEFAULT_PRIVACY_LEGAL =
  'Eventuais informações enviadas voluntariamente pelo visitante por meio do WhatsApp são tratadas exclusivamente para contato inicial e atendimento institucional, sem caráter de consultoria jurídica prévia, em conformidade com o Provimento 205/2021 da OAB e com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).';

export function isPlaceholder(value?: unknown): boolean {
  if (!value || typeof value !== 'string') {
    return true;
  }
  const trimmed = value.trim();
  if (trimmed === '') {
    return true;
  }
  return PLACEHOLDER_PATTERNS.some((pattern) => pattern.test(trimmed));
}

export function cleanText(value?: unknown): string {
  return isPlaceholder(value) ? '' : String(value).trim();
}

export function sanitizeLocalAssetPath(value?: unknown): string {
  const clean = cleanText(value);
  if (!clean || /^https?:\/\//i.test(clean) || /^\/\//.test(clean)) {
    return '';
  }
  return clean;
}

export function resolveAsset(baseUrl: string, path?: unknown): string {
  const clean = sanitizeLocalAssetPath(path);
  if (!clean) {
    return '';
  }
  const normalizedBase = (baseUrl || '/').trim().replace(/\/+$/, '');
  const normalizedPath = clean.replace(/^\/+/, '');
  return `${normalizedBase}/${normalizedPath}`;
}

const INITIALS_STOP_WORDS = new Set(['de', 'da', 'do', 'dos', 'das', 'e']);

export function getInitials(name?: unknown): string {
  const clean = cleanText(name);
  if (!clean) {
    return '';
  }
  const words = clean
    .split(/\s+/)
    .filter((word) => word && !INITIALS_STOP_WORDS.has(word.toLowerCase()));
  if (words.length >= 2) {
    return `${words[0].charAt(0)}${words[1].charAt(0)}`.toUpperCase();
  }
  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }
  return clean.replace(/\s+/g, '').slice(0, 2).toUpperCase();
}

export function isValidHttpUrl(value?: unknown): boolean {
  const cleaned = cleanText(value);
  if (!cleaned) {
    return false;
  }
  try {
    const parsed = new URL(cleaned);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isValidMapsEmbedUrl(value?: unknown): boolean {
  return isValidHttpUrl(value) && /google\.[a-z.]+\/maps\/embed/i.test(String(value));
}

export function withBase(baseUrl: string, path = ''): string {
  const trimmedPath = (path || '').trim();
  if (/^https?:\/\//i.test(trimmedPath)) {
    return trimmedPath;
  }

  const rawBase = (baseUrl || '/').trim() || '/';
  const normalizedBase = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

  if (!trimmedPath || trimmedPath === '/') {
    return normalizedBase;
  }

  if (trimmedPath.startsWith('#') || trimmedPath.startsWith('?')) {
    return `${normalizedBase}${trimmedPath}`;
  }

  const cleanPath = trimmedPath.replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}

export function resolveAbsoluteUrl(siteUrl: string, relativeOrAbsolute: string): string {
  const target = (relativeOrAbsolute || '').trim();
  if (/^https?:\/\//i.test(target)) {
    return target;
  }
  const base = (siteUrl || '').trim();
  if (!base) {
    return target;
  }
  const cleanPath = target.replace(/^\/+/, '');
  return new URL(cleanPath, `${base.replace(/\/+$/, '')}/`).toString();
}

export function buildWhatsAppUrl(numero?: unknown, mensagem?: unknown): string {
  const digits = cleanText(numero).replace(/\D/g, '');
  if (!digits) {
    return '';
  }
  const msg = cleanText(mensagem);
  return msg
    ? `https://wa.me/${digits}?text=${encodeURIComponent(msg)}`
    : `https://wa.me/${digits}`;
}

export function extractLocalityRegion(
  areaServed?: unknown,
  fallbackCidade?: unknown,
  fallbackUf?: unknown,
): LocalityRegion {
  const raw = cleanText(areaServed);
  const match = raw.match(/^(.+?)\s*[-/]\s*([A-Za-z]{2})$/);
  if (match) {
    return {
      locality: match[1].trim(),
      region: match[2].toUpperCase(),
    };
  }
  return {
    locality: cleanText(fallbackCidade),
    region: cleanText(fallbackUf),
  };
}

function getNicheConfig(schemaType: string): NicheConfig {
  if (schemaType === 'DrivingSchool') {
    return {
      isLegal: false,
      servicosTitulo: 'Serviços e Categorias',
      contatoLabel: 'Simular CNH',
      ctaPadrao: 'Simular CNH no WhatsApp',
      localLabel: 'Localização',
      registroLabel: 'Credenciamento',
    };
  }
  if (schemaType === 'MedicalClinic' || schemaType === 'Dentist') {
    return {
      isLegal: false,
      servicosTitulo: 'Especialidades e Procedimentos',
      contatoLabel: 'Agendar',
      ctaPadrao: 'Agendar pelo WhatsApp',
      localLabel: 'Cidade',
      registroLabel: 'Registro',
    };
  }
  if (schemaType === 'LegalService') {
    return {
      isLegal: true,
      servicosTitulo: 'Áreas de Atuação',
      contatoLabel: 'Contato',
      ctaPadrao: 'Falar pelo WhatsApp',
      localLabel: 'Comarca',
      registroLabel: 'Inscrição',
    };
  }
  return {
    isLegal: false,
    servicosTitulo: 'Nossos Serviços',
    contatoLabel: 'Contato',
    ctaPadrao: 'Falar no WhatsApp',
    localLabel: 'Localização',
    registroLabel: 'Registro',
  };
}

function formatFieldLabel(key: string): string {
  if (FIELD_LABELS[key]) {
    return FIELD_LABELS[key];
  }
  const spaced = key.replace(/_/g, ' ').trim();
  return spaced ? spaced.charAt(0).toUpperCase() + spaced.slice(1) : '';
}

function normalizePreTriagemCampos(ptRaw: Record<string, any> | undefined): PreTriagemCampo[] {
  if (!ptRaw || typeof ptRaw !== 'object') {
    return [];
  }

  if (Array.isArray(ptRaw.campos)) {
    return ptRaw.campos
      .map((item: any): PreTriagemCampo => {
        const id = cleanText(item?.id);
        const label = cleanText(item?.label) || formatFieldLabel(id);
        const opcoes = Array.isArray(item?.opcoes)
          ? item.opcoes.map((opt: unknown) => cleanText(opt)).filter(Boolean)
          : [];
        return { id, label, opcoes };
      })
      .filter((campo: PreTriagemCampo) => Boolean(campo.id && campo.opcoes.length > 0));
  }

  let entriesSource: Record<string, unknown> | null = null;
  if (ptRaw.campos && typeof ptRaw.campos === 'object') {
    entriesSource = ptRaw.campos;
  } else if (Array.isArray(ptRaw.areas) || Array.isArray(ptRaw.modalidades)) {
    entriesSource = {
      ...(Array.isArray(ptRaw.areas) ? { area: ptRaw.areas } : {}),
      ...(Array.isArray(ptRaw.modalidades) ? { modalidade: ptRaw.modalidades } : {}),
    };
  }

  if (!entriesSource) {
    return [];
  }

  return Object.entries(entriesSource)
    .map(([rawKey, rawOptions]): PreTriagemCampo => {
      const id = cleanText(rawKey);
      const opcoes = Array.isArray(rawOptions)
        ? rawOptions.map((opt) => cleanText(opt)).filter(Boolean)
        : [];
      return {
        id,
        label: formatFieldLabel(id),
        opcoes,
      };
    })
    .filter((campo) => Boolean(campo.id && campo.opcoes.length > 0));
}

function normalizeServicosList(rawList: unknown): ServicoItem[] {
  if (!Array.isArray(rawList)) {
    return [];
  }
  return rawList
    .map((item: any): ServicoItem => {
      if (typeof item === 'string') {
        return { titulo: cleanText(item), descricao: '' };
      }
      return {
        titulo: cleanText(item?.titulo),
        descricao: cleanText(item?.descricao),
      };
    })
    .filter((item) => Boolean(item.titulo || item.descricao));
}

export function normalizeSiteData(
  clienteRaw: Record<string, any> = {},
  togglesRaw: Record<string, any> = {},
  baseUrl = '/',
): NormalizedSiteData {
  const schemaType = cleanText(clienteRaw?.schema_org?.type) || 'LocalBusiness';
  const niche = getNicheConfig(schemaType);
  const isLegal = niche.isLegal;

  const negocioRaw = clienteRaw?.negocio ?? {};
  const contatoRaw = clienteRaw?.contato ?? {};
  const seoRaw = clienteRaw?.seo ?? {};
  const heroRaw = clienteRaw?.hero ?? {};
  const midiaRaw = clienteRaw?.midia ?? {};
  const sobreRaw = clienteRaw?.sobre ?? {};
  const depRaw = clienteRaw?.depoimentos ?? {};
  const ptRaw = clienteRaw?.pre_triagem ?? {};

  const nome = cleanText(negocioRaw?.nome);
  const negocio = {
    nome,
    nome_oficial: cleanText(negocioRaw?.nome_oficial) || nome,
    slogan: cleanText(negocioRaw?.slogan),
    registro_profissional: cleanText(negocioRaw?.registro_profissional),
    cnpj: cleanText(negocioRaw?.cnpj),
    anos_experiencia: cleanText(negocioRaw?.anos_experiencia),
    rodape_aviso:
      cleanText(negocioRaw?.rodape_aviso) ||
      (isLegal ? 'Conteúdo meramente informativo, em conformidade com o Provimento 205/2021 da OAB.' : ''),
  };

  const whatsapp_numero = cleanText(contatoRaw?.whatsapp_numero ?? negocioRaw?.whatsapp_numero).replace(/\D/g, '');
  const whatsapp_mensagem = cleanText(
    contatoRaw?.whatsapp_mensagem ?? negocioRaw?.whatsapp_mensagem ?? negocioRaw?.whatsapp_mensagem_padrao,
  );
  const endereco = cleanText(contatoRaw?.endereco ?? negocioRaw?.endereco);
  const rawEmbedUrl = contatoRaw?.mapa_embed_url ?? negocioRaw?.mapa_embed_url;
  const mapaQuery = [negocio.nome, endereco].filter(Boolean).join(' - ');

  const contato = {
    whatsapp_numero,
    whatsapp_mensagem,
    whatsapp_url: buildWhatsAppUrl(whatsapp_numero, whatsapp_mensagem),
    telefone_exibicao: cleanText(contatoRaw?.telefone_exibicao ?? negocioRaw?.telefone_exibicao),
    email: cleanText(contatoRaw?.email ?? negocioRaw?.email),
    endereco,
    cep: cleanText(contatoRaw?.cep ?? negocioRaw?.cep),
    horario: cleanText(contatoRaw?.horario ?? negocioRaw?.horario),
    horario_schema: cleanText(contatoRaw?.horario_schema ?? negocioRaw?.horario_schema),
    mapa_embed_url: isValidMapsEmbedUrl(rawEmbedUrl) ? cleanText(rawEmbedUrl) : '',
    mapa_link_url: mapaQuery
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapaQuery)}`
      : '',
  };

  const url_site = cleanText(seoRaw?.url_site).replace(/\/+$/, '');
  const og_image = sanitizeLocalAssetPath(seoRaw?.og_image) || 'media/og-cover.png';
  const seo = {
    titulo: cleanText(seoRaw?.titulo) || negocio.nome,
    descricao: cleanText(seoRaw?.descricao) || negocio.slogan,
    url_site,
    og_image,
    og_image_url: resolveAbsoluteUrl(url_site, og_image),
  };

  const hero = {
    titulo: cleanText(heroRaw?.titulo) || negocio.nome,
    subtitulo: cleanText(heroRaw?.subtitulo) || cleanText(heroRaw?.resumo) || negocio.slogan,
    cta_texto: cleanText(heroRaw?.cta_texto) || niche.ctaPadrao,
  };

  const midia = {
    logo: sanitizeLocalAssetPath(midiaRaw?.logo),
    logo_alt: cleanText(midiaRaw?.logo_alt) || (negocio.nome ? `Logotipo ${negocio.nome}` : ''),
    logo_fundo_claro: Boolean(midiaRaw?.logo_fundo_claro),
    logo_iniciais: getInitials(negocio.nome),
    hero_imagem: sanitizeLocalAssetPath(midiaRaw?.hero_imagem),
    hero_alt: cleanText(midiaRaw?.hero_alt) || negocio.nome,
    hero_credito: cleanText(midiaRaw?.hero_credito),
  };

  const autoridade: AutoridadeItem[] = Array.isArray(clienteRaw?.autoridade)
    ? clienteRaw.autoridade
        .map((item: any) => ({
          destaque: cleanText(item?.destaque ?? item?.valor),
          legenda: cleanText(item?.legenda ?? item?.rotulo),
        }))
        .filter((item: AutoridadeItem) => Boolean(item.destaque || item.legenda))
    : [];

  const paragrafos: string[] = Array.isArray(sobreRaw?.paragrafos)
    ? sobreRaw.paragrafos.map((p: unknown) => cleanText(p)).filter(Boolean)
    : [cleanText(sobreRaw?.texto)].filter(Boolean);

  const diferenciais: string[] = Array.isArray(sobreRaw?.diferenciais)
    ? sobreRaw.diferenciais.map((d: unknown) => cleanText(d)).filter(Boolean)
    : [];

  const sobre = {
    titulo: cleanText(sobreRaw?.titulo),
    paragrafos,
    diferenciais,
  };

  const destaqueRaw = clienteRaw?.servicos_destaque ?? clienteRaw?.servicos_correspondencia;
  const destaqueItens = normalizeServicosList(destaqueRaw?.itens);
  const servicos_destaque: ServicosDestaque | null =
    destaqueItens.length > 0
      ? {
          titulo: cleanText(destaqueRaw?.titulo),
          descricao: cleanText(destaqueRaw?.descricao),
          itens: destaqueItens,
        }
      : null;

  const servicos_titulo = cleanText(clienteRaw?.servicos_titulo) || niche.servicosTitulo;
  const servicos = normalizeServicosList(clienteRaw?.servicos);

  const rawConvenios = Array.isArray(clienteRaw?.convenios)
    ? clienteRaw.convenios
    : Array.isArray(clienteRaw?.convenios?.itens)
      ? clienteRaw.convenios.itens
      : [];
  const convenios: string[] = isLegal
    ? []
    : rawConvenios.map((item: unknown) => cleanText(item)).filter(Boolean);

  const depoimentosItens: DepoimentoItem[] = isLegal || !Array.isArray(depRaw?.itens)
    ? []
    : depRaw.itens
        .map((item: any) => ({
          autor: cleanText(item?.autor ?? item?.nome),
          texto: cleanText(item?.texto),
        }))
        .filter((item: DepoimentoItem) => Boolean(item.autor && item.texto));

  const depoimentos = isLegal
    ? {
        nota_media: '',
        total_avaliacoes: '',
        link_google_maps: '',
        itens: [] as DepoimentoItem[],
      }
    : {
        nota_media: cleanText(depRaw?.nota_media),
        total_avaliacoes: cleanText(depRaw?.total_avaliacoes),
        link_google_maps: isValidHttpUrl(depRaw?.link_google_maps)
          ? cleanText(depRaw.link_google_maps)
          : contato.mapa_link_url,
        itens: depoimentosItens,
      };

  const pre_triagem = {
    titulo: cleanText(ptRaw?.titulo),
    subtitulo: cleanText(ptRaw?.subtitulo) || cleanText(ptRaw?.descricao),
    campos: normalizePreTriagemCampos(ptRaw),
    template_mensagem: cleanText(ptRaw?.template_mensagem),
  };

  const faq: FaqItem[] = Array.isArray(clienteRaw?.faq)
    ? clienteRaw.faq
        .map((item: any) => ({
          pergunta: cleanText(item?.pergunta),
          resposta: cleanText(item?.resposta),
        }))
        .filter((item: FaqItem) => Boolean(item.pergunta && item.resposta))
    : [];

  const privacidade = {
    tratamento:
      cleanText(clienteRaw?.privacidade?.tratamento) ||
      (isLegal ? DEFAULT_PRIVACY_LEGAL : DEFAULT_PRIVACY_GENERAL),
  };

  const toggles: NormalizedToggles = {
    hero_imagem: Boolean(togglesRaw?.hero_imagem && midia.hero_imagem),
    barra_autoridade: Boolean(togglesRaw?.barra_autoridade && autoridade.length > 0),
    sobre: Boolean(
      togglesRaw?.sobre && (sobre.titulo || sobre.paragrafos.length > 0 || sobre.diferenciais.length > 0),
    ),
    servicos: Boolean(togglesRaw?.servicos && (servicos.length > 0 || servicos_destaque)),
    convenios: Boolean(!isLegal && togglesRaw?.convenios && convenios.length > 0),
    pre_triagem_whatsapp: Boolean(
      togglesRaw?.pre_triagem_whatsapp && contato.whatsapp_numero && pre_triagem.campos.length > 0,
    ),
    depoimentos: Boolean(
      !isLegal &&
        togglesRaw?.depoimentos &&
        (depoimentos.itens.length > 0 || (depoimentos.nota_media && depoimentos.total_avaliacoes)),
    ),
    faq: Boolean(togglesRaw?.faq && faq.length > 0),
    mapa: Boolean(togglesRaw?.mapa && (contato.endereco || contato.mapa_embed_url)),
  };

  const navCandidates: Array<{ active: boolean; id: string; label: string; anchor: string }> = [
    { active: toggles.sobre, id: 'sobre', label: 'Sobre', anchor: '#sobre' },
    { active: toggles.servicos, id: 'servicos', label: 'Serviços', anchor: '#servicos' },
    { active: toggles.convenios, id: 'convenios', label: 'Convênios', anchor: '#convenios' },
    { active: toggles.depoimentos, id: 'depoimentos', label: 'Avaliações', anchor: '#depoimentos' },
    { active: toggles.pre_triagem_whatsapp, id: 'simulacao', label: niche.contatoLabel, anchor: '#simulacao' },
    { active: toggles.faq, id: 'duvidas', label: 'Dúvidas', anchor: '#duvidas' },
    { active: toggles.mapa, id: 'localizacao', label: niche.localLabel, anchor: '#localizacao' },
  ];

  const navItems: NavItem[] = navCandidates
    .filter((item) => item.active)
    .slice(0, 6)
    .map((item) => ({
      id: item.id,
      label: item.label,
      href: withBase(baseUrl, item.anchor),
    }));

  const areaServed = cleanText(clienteRaw?.schema_org?.areaServed);
  const priceRange = cleanText(clienteRaw?.schema_org?.priceRange);
  const { locality, region } = extractLocalityRegion(
    areaServed,
    contatoRaw?.cidade ?? negocioRaw?.cidade,
    contatoRaw?.uf ?? negocioRaw?.uf,
  );

  const address: Record<string, string> = {
    '@type': 'PostalAddress',
    ...(contato.endereco ? { streetAddress: contato.endereco } : {}),
    ...(contato.cep ? { postalCode: contato.cep } : {}),
    ...(locality ? { addressLocality: locality } : {}),
    ...(region ? { addressRegion: region } : {}),
    addressCountry: 'BR',
  };

  const notaNum = Number(depoimentos.nota_media.replace(',', '.'));
  const totalNum = Number(depoimentos.total_avaliacoes);
  const hasAggregateRating =
    !isLegal &&
    Number.isFinite(notaNum) &&
    notaNum > 0 &&
    Number.isFinite(totalNum) &&
    totalNum > 0;

  const telephone = contato.telefone_exibicao || (contato.whatsapp_numero ? `+${contato.whatsapp_numero}` : '');

  const schemaOrg: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': schemaType,
    ...(negocio.nome ? { name: negocio.nome } : {}),
    ...(seo.descricao ? { description: seo.descricao } : {}),
    ...(seo.url_site ? { url: seo.url_site } : {}),
    ...(telephone ? { telephone } : {}),
    ...(priceRange ? { priceRange } : {}),
    ...(Object.keys(address).length > 2 ? { address } : {}),
    ...(contato.horario_schema ? { openingHours: contato.horario_schema } : {}),
    ...(areaServed ? { areaServed } : {}),
    ...(hasAggregateRating
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: String(notaNum),
            reviewCount: String(totalNum),
          },
        }
      : {}),
  };

  return {
    site: {
      schema_org: {
        type: schemaType,
        priceRange,
        areaServed,
      },
      negocio,
      contato,
      seo,
      hero,
      midia,
      autoridade,
      sobre,
      servicos_destaque,
      servicos_titulo,
      servicos,
      convenios,
      depoimentos,
      pre_triagem,
      faq,
      privacidade,
    },
    toggles,
    navItems,
    schemaOrg,
    niche,
  };
}

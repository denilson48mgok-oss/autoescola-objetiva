import type { APIRoute } from 'astro';
import { site, toggles } from '../lib/site';

export const GET: APIRoute = () => {
  const { negocio, seo, contato, schema_org, servicos_destaque, servicos_titulo, servicos, faq } = site;

  const sections: string[] = [
    `# ${negocio.nome}`,
    ...(seo.descricao ? [`> ${seo.descricao}`] : []),
  ];

  const serviceLines: string[] = [];

  if (servicos_destaque && servicos_destaque.itens.length > 0) {
    if (servicos_destaque.titulo) {
      serviceLines.push(`### ${servicos_destaque.titulo}`);
    }
    if (servicos_destaque.descricao) {
      serviceLines.push(servicos_destaque.descricao);
    }
    serviceLines.push(
      ...servicos_destaque.itens.map((item) =>
        item.descricao ? `- **${item.titulo}**: ${item.descricao}` : `- **${item.titulo}**`,
      ),
    );
  }

  if (servicos.length > 0) {
    if (servicos_destaque && servicos_destaque.itens.length > 0 && servicos_titulo) {
      serviceLines.push(`### ${servicos_titulo}`);
    }
    serviceLines.push(
      ...servicos.map((item) =>
        item.descricao ? `- **${item.titulo}**: ${item.descricao}` : `- **${item.titulo}**`,
      ),
    );
  }

  if (serviceLines.length > 0) {
    sections.push(`## Serviços / Áreas de Atuação`, ...serviceLines);
  }

  const contatoLines = [
    ...(contato.endereco ? [`- **Endereço**: ${contato.endereco}`] : []),
    ...(contato.cep ? [`- **CEP**: ${contato.cep}`] : []),
    ...(schema_org.areaServed ? [`- **Região atendida**: ${schema_org.areaServed}`] : []),
    ...(contato.horario ? [`- **Horário de atendimento**: ${contato.horario}`] : []),
    ...(negocio.registro_profissional
      ? [`- **Registro profissional**: ${negocio.registro_profissional}`]
      : []),
    ...(negocio.cnpj ? [`- **CNPJ**: ${negocio.cnpj}`] : []),
    ...(contato.telefone_exibicao ? [`- **Telefone**: ${contato.telefone_exibicao}`] : []),
    ...(contato.email ? [`- **E-mail**: ${contato.email}`] : []),
    ...(contato.whatsapp_numero
      ? [`- **WhatsApp**: https://wa.me/${contato.whatsapp_numero}`]
      : []),
  ];

  if (contatoLines.length > 0) {
    sections.push(`## Informações Locais e Contato`, ...contatoLines);
  }

  if (toggles.faq && faq.length > 0) {
    sections.push(
      `## Perguntas Frequentes`,
      ...faq.map((item) => `### ${item.pergunta}\n${item.resposta}`),
    );
  }

  return new Response(`${sections.join('\n\n')}\n`, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
};

import type { ProposalData } from '../types/proposal'

export const defaultProposal: ProposalData = {
  id: 'nvx-proposal-2026-001', code: 'NVX-2026-001', issueDate: '2026-12-07', validUntil: '2026-12-21', theme: 'nvx-gold',
  issuer: { brandName: 'NVX Web Solutions', tagline: 'Experiências digitais que geram negócios', email: 'contato@nvxweb.com.br', phone: '+55 (11) 4000-2026', document: '12.345.678/0001-90', website: 'www.nvxweb.com.br' },
  client: { name: 'Mariana Costa', company: 'Costa & Lima Arquitetura', email: 'mariana@costalima.com.br', phone: '+55 (11) 98888-1212' },
  project: { title: 'Presença digital e geração de leads', summary: 'Criação de um site institucional responsivo integrado a uma landing page de alta conversão, com foco em apresentar o portfólio do escritório e captar novos projetos.', timeline: '6 semanas após aprovação e recebimento dos materiais' },
  items: [
    { id: 'item-1', title: 'Planejamento e arquitetura', description: 'Imersão, definição de sitemap, jornada do usuário e estrutura de conteúdo.', quantity: 1, unitPrice: 1800 },
    { id: 'item-2', title: 'Site institucional responsivo', description: 'Design e desenvolvimento de até 6 páginas, com CMS para atualização de projetos.', quantity: 1, unitPrice: 6800 },
    { id: 'item-3', title: 'Landing page de alta conversão', description: 'Página de campanha com formulário, provas sociais e integração ao CRM.', quantity: 1, unitPrice: 3200 },
    { id: 'item-4', title: 'SEO, analytics e publicação', description: 'Configuração técnica de SEO, Google Analytics 4, Search Console e publicação.', quantity: 1, unitPrice: 1400 },
  ],
  discountType: 'percent', discountValue: 0, taxPercent: 0,
  milestones: [{ id: 'milestone-1', label: 'Entrada', percentage: 50, dueTiming: 'Na aprovação da proposta' }, { id: 'milestone-2', label: 'Entrega final', percentage: 50, dueTiming: 'Na publicação do projeto' }],
  terms: 'Esta proposta é válida até a data indicada. O início do cronograma ocorre após aprovação formal e pagamento da entrada. O cliente fornecerá textos, imagens e acessos necessários em até 5 dias úteis. Estão incluídas duas rodadas de revisão por etapa; alterações de escopo serão orçadas separadamente. Hospedagem, domínio e licenças de terceiros não estão incluídos. A entrega dos arquivos e a transferência dos direitos de uso ocorrem após a quitação integral.',
  signatureDataUrl: null, signedBy: '',
}


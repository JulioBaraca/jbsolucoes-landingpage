// Conteúdo institucional da JB Soluções. Tudo aqui é factual: nada de métricas, clientes ou datas inventadas.

export const site = {
  name: 'JB Soluções',
  url: 'https://www.jbsolucoesti.com',
  title: 'JB Soluções | Produtos digitais, SaaS e automação',
  description:
    'A JB Soluções idealiza, desenvolve e evolui os próprios produtos SaaS, automações e soluções digitais que simplificam processos e o dia a dia de pessoas e empresas.',
  locale: 'pt_BR',
} as const;

export const contact = {
  email: 'julio.baraca@jbsolucoesti.com',
  whatsappDisplay: '(16) 99702-8420',
  whatsappUrl: 'https://wa.me/5516997028420?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20JB%20Solu%C3%A7%C3%B5es.',
  linkedinUrl: 'https://www.linkedin.com/in/julio-baraca/',
  linkedinDisplay: 'linkedin.com/in/julio-baraca',
} as const;

export const nav = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#produtos', label: 'Produtos' },
  { href: '#filosofia', label: 'Filosofia' },
  { href: '#fundador', label: 'Fundador' },
  { href: '#contato', label: 'Contato' },
] as const;

export type BoardStatus = 'ativo' | 'concepcao';

export const board = [
  {
    code: 'CADERLINK',
    name: 'CaderLink',
    role: 'Agendamento online para quem atende com hora marcada',
    status: 'Em desenvolvimento',
    detail: 'Demonstração pública',
    state: 'ativo' as BoardStatus,
    href: '#caderlink',
  },
  {
    code: 'LIGANZA',
    name: 'Liganza',
    role: 'Próximo produto',
    status: 'Em concepção',
    detail: 'Sem data definida',
    state: 'concepcao' as BoardStatus,
    href: '#liganza',
  },
  {
    code: 'ESTE SITE',
    name: 'jbsolucoesti.com',
    role: 'A presença da JB, construída como produto',
    status: 'No ar',
    detail: 'Versão 2.0',
    state: 'ativo' as BoardStatus,
    href: '#versoes',
  },
] as const;

/** Palavras que viram no título principal. A última é onde o painel assenta. */
export const heroWords = ['SISTEMAS', 'AUTOMAÇÕES', 'SOLUÇÕES', 'PRODUTOS'] as const;

export const pillars = [
  'Inovação',
  'Tecnologia',
  'Automação',
  'Eficiência',
  'Simplicidade',
  'Experiência do usuário',
  'Melhoria contínua',
  'Qualidade de software',
  'Segurança',
  'Evolução tecnológica',
] as const;

export const capabilities = [
  {
    code: 'SAAS',
    title: 'Produtos SaaS',
    text: 'Software por assinatura que a própria JB idealiza, mantém e evolui. O CaderLink é o primeiro deles.',
  },
  {
    code: 'WEB',
    title: 'Sistemas web',
    text: 'Aplicações no navegador para operar processos e atender clientes, com cadastros, regras de negócio e painéis.',
  },
  {
    code: 'APP',
    title: 'Aplicações digitais',
    text: 'Experiências pensadas primeiro para o celular, que é onde as pessoas resolvem as coisas.',
  },
  {
    code: 'AUTO',
    title: 'Automação de processos',
    text: 'Tarefas repetitivas viram fluxos automáticos. Menos retrabalho, menos erro de digitação, mais tempo livre.',
  },
  {
    code: 'IA',
    title: 'Inteligência artificial aplicada',
    text: 'IA usada onde resolve um problema concreto: classificar, resumir, responder, decidir mais rápido.',
  },
  {
    code: 'DADOS',
    title: 'Dados e inteligência analítica',
    text: 'Modelagem, tratamento e visualização de dados para decidir com base em evidência, não em impressão.',
  },
  {
    code: 'API',
    title: 'Integração entre sistemas',
    text: 'Sistemas que conversam entre si por APIs, sem planilhas fazendo a ponte entre um e outro.',
  },
  {
    code: 'FOCO',
    title: 'Soluções para produtividade',
    text: 'Ferramentas que encurtam o caminho entre a intenção e o resultado no trabalho de todo dia.',
  },
] as const;

export const principles = [
  {
    key: 'SIMPLIFICAR',
    title: 'Simplificar o complexo.',
    text: 'A tecnologia deve reduzir dificuldades, e não criar novas barreiras.',
  },
  {
    key: 'INOVAR',
    title: 'Inovar com propósito.',
    text: 'Toda inovação deve resolver um problema real ou proporcionar uma experiência melhor.',
  },
  {
    key: 'AUTOMATIZAR',
    title: 'Automatizar para evoluir.',
    text: 'Reduzir tarefas repetitivas permite que pessoas e empresas direcionem seus esforços para o que importa.',
  },
  {
    key: 'MELHORAR',
    title: 'Melhorar continuamente.',
    text: 'Nenhum produto está definitivamente concluído. Evolução, aprendizado e refinamento fazem parte do processo.',
  },
] as const;

export const future = [
  { label: 'Ampliar o ecossistema de produtos próprios', status: 'Em construção' },
  { label: 'Automações inteligentes que tiram trabalho repetitivo do caminho', status: 'Em estudo' },
  { label: 'Novas tecnologias, adotadas quando resolvem algo de verdade', status: 'Em exploração' },
  { label: 'Soluções cada vez mais acessíveis, eficientes e intuitivas', status: 'Contínuo' },
] as const;

/** Registro de versões do próprio site (datas reais do repositório). */
export const versions = [
  { version: '2.0', date: '2026-12-08', label: 'Novo site institucional' },
  { version: '1.0', date: '2026-12-06', label: 'Primeira versão no ar' },
] as const;

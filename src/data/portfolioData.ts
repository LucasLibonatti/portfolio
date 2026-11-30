export interface ExperienceItem {
  id: string;
  number: string;
  company: string;
  role: string;
  period: string;
  bullets: string[];
  badge: string;
  side: 'left' | 'right';
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  dateTag: string;
  urlLabel: string;
  liveUrl?: string;
  githubUrl?: string;
  previewImage?: string;
  customPreview?: 'entrevistai' | 'lexia';
  description: string;
  stack: string[];
  primaryLabel: string;
  secondaryLabel: string;
  isConfidentialOrDev?: boolean;
}

export type SkillCategory = 'Todas' | 'Linguagens' | 'Frontend' | 'Backend & IA' | 'Bancos' | 'Ferramentas';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'Todas'>;
  deviconClass?: string;
  iconKey?: 'hono' | 'groq' | 'huggingface' | 'neon' | 'obsidian' | 'rest';
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  status: string;
  period: string;
  description: string;
  accent: string;
}

export interface ProfileLinkItem {
  id: string;
  name: string;
  actionLabel: string;
  url: string;
  iconType: 'linkedin' | 'github' | 'mail';
}

export interface ContactPersona {
  name: string;
  email: string;
  purpose: string;
  message: string;
}

export const HERO_WORDS = [
  'DESENVOLVEDOR',
  'PROGRAMADOR',
  'FULL-STACK',
  'ENG. DE IA',
  'CONSTRUTOR',
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Início' },
  { id: 'about', label: 'Sobre' },
  { id: 'experience', label: 'Experiência' },
  { id: 'projects', label: 'Projetos' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Formação' },
  { id: 'profiles', label: 'Perfis' },
  { id: 'contact', label: 'Contato' },
] as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'banco-do-brasil',
    number: '01',
    company: 'Banco do Brasil · Atendimento Estilo (TJSP)',
    role: 'Recepcionista Corporativo',
    period: 'JAN 2026 – ATUAL',
    badge: 'BB Estilo · TJSP',
    side: 'left',
    bullets: [
      'Atendimento presencial e telefônico de alto padrão a magistrados, clientes Estilo e colaboradores no posto do TJSP (Conde de Sarzedas, 38), organizando controle de acesso, triagem e fluxo de demandas.',
      'Apoio operacional junto à agência bancária na entrega controlada de cartões, cheques e documentos com discrição; mantido no posto na transição contratual da Plataforma para a Kantro (Jun/2026).',
    ],
  },
  {
    id: 'cruzeiro-do-sul',
    number: '02',
    company: 'Universidade Cruzeiro do Sul',
    role: 'Bacharelado em Ciência da Computação (4º Semestre)',
    period: 'JAN 2025 – DEZ 2028',
    badge: 'Média Global 8,5',
    side: 'right',
    bullets: [
      'Formação noturna com foco prático em Estruturas de Dados, Programação Orientada a Objetos, Banco de Dados, Análise e Projeto de Sistemas, Engenharia de Software e Redes.',
      'Liderança técnica e arquitetura Full-Stack no Projeto HUB 2 (Scrum Team 14), dando origem à plataforma OmniLearn em produção.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'omnilearn',
    title: 'OmniLearn (Educação Eficiente)',
    category: 'Plataforma EdTech IA',
    dateTag: 'NOV-2K26',
    urlLabel: 'https://educacao-eficiente.vercel.app',
    liveUrl: 'https://educacao-eficiente.vercel.app/',
    githubUrl: 'https://github.com/LucasLibonatti/OmniLearn',
    previewImage: '/previews/omnilearn-preview.png',
    description:
      'Plataforma gamificada de microlearning com IA (Prof. Omni), flashcards Leitner, leitura local de PDF/PPTX, conformidade LGPD e roteamento híbrido Groq / NVIDIA NIM.',
    stack: ['React 18', 'TypeScript', 'Tailwind v4', 'Hono', 'Neon PostgreSQL', 'Better Auth', 'Vitest'],
    primaryLabel: 'Ver ao Vivo',
    secondaryLabel: 'GitHub',
  },
  {
    id: 'matchbook',
    title: 'MatchBook',
    category: 'App Web de IA',
    dateTag: 'NOV-2K26',
    urlLabel: 'https://matchbook-br.vercel.app',
    liveUrl: 'https://matchbook-br.vercel.app/',
    githubUrl: 'https://github.com/LucasLibonatti/MatchBook',
    previewImage: '/previews/matchbook-preview.jpg',
    description:
      'Descoberta literária em swipe 60fps: escolha 3 obras e receba 10 recomendações em carregamento progressivo 5+5, com capas HD (Apple Books + Google Books), filtros de estilo e Minha Biblioteca.',
    stack: ['React 19', 'TypeScript', 'Vite 8', 'Tailwind v4', 'Framer Motion', 'Hono', 'Groq API', 'Vitest'],
    primaryLabel: 'Ver ao Vivo',
    secondaryLabel: 'GitHub',
  },
  {
    id: 'entrevistai',
    title: 'EntrevistAI',
    category: 'Simulador de Entrevistas IA',
    dateTag: 'NOV-2K26',
    urlLabel: 'https://entrevist-ai-xi.vercel.app',
    liveUrl: 'https://entrevist-ai-xi.vercel.app',
    githubUrl: 'https://github.com/LucasLibonatti/EntrevistAI',
    customPreview: 'entrevistai',
    description:
      'Simulador estilo Google Meet com Avatar 3D e sincronia labial (TalkingHead), voz neural PT-BR, Groq Whisper STT, leitura local de currículo PDF, LGPD e 28 testes Vitest.',
    stack: ['React 19', 'TypeScript', 'Hono', 'Neon PostgreSQL', 'Better Auth', 'TalkingHead 3D', 'Groq Whisper'],
    primaryLabel: 'Ver ao Vivo',
    secondaryLabel: 'GitHub',
  },
  {
    id: 'lexia',
    title: 'Lexia',
    category: 'SaaS B2B · LegalTech IA',
    dateTag: '70% DEV',
    urlLabel: 'lexia://whatsapp-datajud-cnj',
    customPreview: 'lexia',
    description:
      'Assistente virtual jurídico multi-tenant para WhatsApp: consulta movimentações reais na API Pública do DataJud (CNJ), traduz o juridiquês com travas éticas e inclui painel do escritório.',
    stack: ['React 19', 'TypeScript', 'Tailwind v4', 'Hono', 'Neon PostgreSQL', 'DataJud CNJ', 'Groq API', 'Vitest'],
    primaryLabel: 'Conversar Sobre',
    secondaryLabel: 'Em Desenvolvimento',
    isConfidentialOrDev: true,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  'Todas',
  'Linguagens',
  'Frontend',
  'Backend & IA',
  'Bancos',
  'Ferramentas',
];

export const SKILLS: SkillItem[] = [
  // Linguagens
  { name: 'Java', category: 'Linguagens', deviconClass: 'devicon-java-plain colored' },
  { name: 'Python', category: 'Linguagens', deviconClass: 'devicon-python-plain colored' },
  { name: 'TypeScript', category: 'Linguagens', deviconClass: 'devicon-typescript-plain colored' },
  { name: 'JavaScript', category: 'Linguagens', deviconClass: 'devicon-javascript-plain colored' },
  { name: 'SQL', category: 'Linguagens', deviconClass: 'devicon-azuresqldatabase-plain colored' },

  // Frontend
  { name: 'React', category: 'Frontend', deviconClass: 'devicon-react-original colored' },
  { name: 'HTML5', category: 'Frontend', deviconClass: 'devicon-html5-plain colored' },
  { name: 'CSS3', category: 'Frontend', deviconClass: 'devicon-css3-plain colored' },
  { name: 'Tailwind CSS', category: 'Frontend', deviconClass: 'devicon-tailwindcss-original colored' },
  { name: 'Vite', category: 'Frontend', deviconClass: 'devicon-vitejs-plain colored' },
  { name: 'Three.js', category: 'Frontend', deviconClass: 'devicon-threejs-original' },

  // Backend & IA
  { name: 'Hono', category: 'Backend & IA', iconKey: 'hono' },
  { name: 'Node.js', category: 'Backend & IA', deviconClass: 'devicon-nodejs-plain colored' },
  { name: 'APIs REST', category: 'Backend & IA', iconKey: 'rest' },
  { name: 'Groq API', category: 'Backend & IA', iconKey: 'groq' },
  { name: 'Hugging Face', category: 'Backend & IA', iconKey: 'huggingface' },

  // Bancos
  { name: 'PostgreSQL', category: 'Bancos', deviconClass: 'devicon-postgresql-plain colored' },
  { name: 'Neon Serverless', category: 'Bancos', iconKey: 'neon' },
  { name: 'Supabase', category: 'Bancos', deviconClass: 'devicon-supabase-plain colored' },
  { name: 'MySQL', category: 'Bancos', deviconClass: 'devicon-mysql-plain colored' },

  // Ferramentas
  { name: 'Git', category: 'Ferramentas', deviconClass: 'devicon-git-plain colored' },
  { name: 'GitHub', category: 'Ferramentas', deviconClass: 'devicon-github-original' },
  { name: 'Vercel', category: 'Ferramentas', deviconClass: 'devicon-vercel-original' },
  { name: 'Vitest', category: 'Ferramentas', deviconClass: 'devicon-vitest-plain colored' },
  { name: 'GitHub Actions', category: 'Ferramentas', deviconClass: 'devicon-githubactions-plain colored' },
  { name: 'VS Code', category: 'Ferramentas', deviconClass: 'devicon-vscode-plain colored' },
  { name: 'Obsidian', category: 'Ferramentas', iconKey: 'obsidian' },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cruzeiro-cc',
    title: 'Ciência da Computação',
    issuer: 'Universidade Cruzeiro do Sul',
    status: '4º / 8 Semestres · Média 8,5',
    period: 'JAN 2025 – DEZ 2028',
    description:
      'Bacharelado noturno em São Paulo com ênfase em Estruturas de Dados, POO (Java), Banco de Dados, APS, Engenharia de Software e Redes.',
    accent: '#a855f7',
  },
  {
    id: 'cisco-networking',
    title: 'Cisco Networking Academy',
    issuer: 'Cisco Systems',
    status: 'Trilha Redes & Certificação',
    period: 'EM ANDAMENTO · 2026',
    description:
      'Preparação em fundamentos de redes de computadores, arquitetura TCP/IP, roteamento, comutação e segurança de infraestrutura.',
    accent: '#38bdf8',
  },
  {
    id: 'smct-sistemas',
    title: 'Produtividade, Redes e Sistemas',
    issuer: 'SMCT São Miguel',
    status: 'Concluído · Certificado',
    period: 'DEZ 2021',
    description:
      'Formação técnica em Pacote Office avançado (Excel, Word e PowerPoint), noções de redes locais e manutenção de computadores.',
    accent: '#4ade80',
  },
];

export const PROFILE_LINKS: ProfileLinkItem[] = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    actionLabel: 'CONECTAR',
    url: 'https://www.linkedin.com/in/lucas-libonatti/',
    iconType: 'linkedin',
  },
  {
    id: 'github',
    name: 'GitHub',
    actionLabel: 'COMMITAR',
    url: 'https://github.com/lucaslibonatti',
    iconType: 'github',
  },
  {
    id: 'email',
    name: 'E-mail',
    actionLabel: 'ENVIAR',
    url: 'mailto:lucasa.libonatti@gmail.com',
    iconType: 'mail',
  },
];

export const CONTACT_PURPOSES = [
  'Oportunidade de Estágio em TI / Dev (30h)',
  'Colaboração em Projeto / Open Source',
  'Mentoria / Networking Técnico',
  'Dúvidas sobre OmniLearn ou MatchBook',
  'Outros Assuntos',
];

export const CONTACT_PERSONAS: ContactPersona[] = [
  {
    name: 'Marina Souza (Tech Recruiter)',
    email: 'marina.souza@empresa.com.br',
    purpose: 'Oportunidade de Estágio em TI / Dev (30h)',
    message: 'Oi Lucas! Vi o OmniLearn e seu perfil em Ciência da Computação. Temos uma vaga de estágio em desenvolvimento 30h...',
  },
  {
    name: 'Rafael Lima (Dev Full-Stack)',
    email: 'rafael.lima@devcommunity.io',
    purpose: 'Colaboração em Projeto / Open Source',
    message: 'Fala Lucas! Curti muito a arquitetura do MatchBook com Hono e Groq. Vamos trocar uma ideia sobre o projeto?',
  },
  {
    name: 'Carlos Eduardo (Tech Lead)',
    email: 'carlos.eduardo@techcorp.com',
    purpose: 'Mentoria / Networking Técnico',
    message: 'Olá Lucas, ótimo trabalho integrando Better Auth e Neon no OmniLearn. Gostaria de conversar sobre sua transição para dev.',
  },
];

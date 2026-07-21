import type { Project } from "@/types";
import coverCT0 from "@/assets/ct0.jpg";
import coverCT1 from "@/assets/ct1.jpg";
import coverCT2 from "@/assets/ct2.jpg";
import coverCT3 from "@/assets/ct3.jpg";
import coverCT4 from "@/assets/ct4.jpg";

export const projects: Project[] = [
  {
    slug: 'catalogando',
    name: 'Catalogando',
    tagline: 'Plataforma de catálogo digital para divulgação de produtos.',
    description:
      'O Catalogando é uma plataforma web desenvolvida em React.js para facilitar a divulgação de produtos por meio de um catálogo digital. O projeto foi criado com foco em simplicidade, organização e acessibilidade, oferecendo uma interface intuitiva e totalmente responsiva para diferentes dispositivos. A aplicação permite visualizar produtos de forma estruturada, proporcionando uma experiência fluida tanto em desktop quanto em dispositivos móveis.',
    problem:
      'Pequenos comerciantes e feirantes frequentemente utilizam redes sociais ou listas desorganizadas para apresentar seus produtos, o que dificulta a navegação, atualização das informações e a experiência do cliente. O Catalogando centraliza essas informações em uma plataforma digital organizada e de fácil acesso.',
    features: [
      'Exibição organizada de produtos em catálogo digital',
      'Interface responsiva para desktop e dispositivos móveis',
      'Navegação intuitiva entre categorias e produtos',
      'Estrutura preparada para integração com APIs REST',
      'Gerenciamento de conteúdo e organização visual dos produtos',
      'Experiência otimizada para diferentes tamanhos de tela',
    ],
    architecture:
      'Aplicação desenvolvida com React.js no frontend, utilizando JavaScript, componentes reutilizáveis e Webpack para empacotamento da aplicação. O projeto foi estruturado seguindo princípios de desenvolvimento Full Stack, com integração a APIs REST desenvolvidas em Node.js e Express.js e persistência de dados em banco de dados relacional.',
    process: [
      'Levantamento dos requisitos do catálogo digital',
      'Definição da estrutura de navegação e organização do conteúdo',
      'Desenvolvimento da interface em React.js',
      'Integração com backend em Node.js e Express.js',
      'Versionamento do código com Git e trabalho seguindo práticas ágeis com Scrum',
      'Testes de responsividade e ajustes de experiência do usuário',
    ],
    learnings: [
      'Construção de interfaces modernas com React.js',
      'Consumo e integração de APIs REST',
      'Organização de projetos Full Stack',
      'Boas práticas de responsividade e UX',
      'Versionamento e colaboração com Git',
      'Aplicação de metodologias ágeis como Scrum',
    ],
    stack: [
      'React.js',
      'Node.js',
      'Express.js',
      'JavaScript',
      'REST API',
      'Banco de Dados',
      'Git',
      'Webpack',
      'Scrum',
    ],
    category: 'Web App',
    status: 'Finalizado',
    visibility: 'private',
    year: 2025,
    cover: coverCT0,
    gallery: [coverCT1, coverCT2, coverCT3, coverCT4],
    githubUrl: 'https://github.com/devSLT',
    demoUrl: 'https://catalogando-react.vercel.app/',
    featured: true,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

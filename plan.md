
# Portfólio Pessoal — Front-end

Front-end completo, dark, minimalista (referências Vercel/Linear/Raycast/Framer), acento âmbar `#F5A524` sobre `#0B0A08`. Stack: **TanStack Start + React + TypeScript + Tailwind v4 + shadcn/ui + Framer Motion + Lucide**. Nada de back-end — todo conteúdo mockado em `src/constants` para futura troca por API.

## Identidade visual

- Fundo `#0B0A08`, superfícies `#141210`, texto `#EDEDED`, muted, borda sutil branca 6%.
- Acento âmbar `#F5A524` + glow `#FFB84D`. Gradientes discretos radiais/lineares.
- Tipografia: **Geist Sans** (UI) + **Geist Mono** (labels/números) via `<link>` no `__root.tsx`.
- Radius 12–16px, sombras low-opacity, grão/noise sutil no hero, grid de fundo tênue.
- Micro-animações Framer Motion: fade-up on view (stagger), hover-lift em cards, magnetic hover em botões primários, cursor-follow glow discreto no hero, transição de página suave.
- Respeita `prefers-reduced-motion`.

## Estrutura de rotas (TanStack Start)

```
src/routes/
  __root.tsx              → shell, fontes, navbar, footer, SEO defaults, JSON-LD Person
  index.tsx               → home (todas as seções em uma página long-scroll)
  projects.$slug.tsx      → detalhe do projeto (banner, galeria, tudo mockado)
  sitemap[.]xml.ts        → sitemap dinâmico com projetos mockados
public/robots.txt
```

Home é single-scroll (Hero → Sobre → Tecnologias → Projetos → Experiência → Formação → Contato) porque foi o formato pedido; **detalhe de projeto vira rota própria** `/projects/[slug]` com `head()` único por projeto (title, description, og:image derivada do banner).

## Organização

```
src/
  components/
    layout/     Navbar, Footer, PageTransition, ScrollToTop
    sections/   Hero, About, TechStack, Projects, Experience, Education, Contact
    cards/      ProjectCard, TimelineItem, TechBadge
    shared/     SectionHeading, GradientText, NoiseOverlay, MagneticButton, Reveal
    ui/         (shadcn existentes)
  hooks/        useActiveSection, useScrollDirection, useMagnetic, useReducedMotion
  lib/          seo.ts, cn (existente)
  constants/    profile.ts, projects.ts, experience.ts, education.ts, tech.ts, nav.ts
  types/        project.ts, experience.ts, tech.ts
```

Cada arquivo em `constants/` é a única fonte de verdade do conteúdo — trocar por fetch depois é substituir o import.

## Componentes/seções (o que cada um entrega)

- **Navbar** fixa, blur no scroll, links âncora, indicador da seção ativa via IntersectionObserver, menu mobile em `Sheet`, botão "back to top" após 600px.
- **Hero**: avatar placeholder (imagem gerada), nome, cargo, bio curta, 4 botões (GitHub, LinkedIn, CV, Contato) — primário âmbar, outros ghost. Grid de fundo + glow radial + noise.
- **Sobre**: parágrafo mock em duas colunas em desktop, uma no mobile, com destaques em `GradientText`.
- **Tecnologias**: 6 categorias (Frontend, Backend, Database, Mobile, Cloud, Tools) — grid de `TechBadge` com ícone Lucide/simple-icons, tooltip shadcn no hover, escala sutil.
- **Projetos**: grid 1/2/3 col; `ProjectCard` com imagem 16/10, título, tags, status, ano, botões Detalhes (`Link` para `/projects/$slug`), GitHub, Demo. 6 projetos mock.
- **Detalhe do projeto** (`/projects/$slug`): banner, título, meta (categoria/status/ano/stack), descrição completa, problema, funcionalidades (lista com ícones), arquitetura (bloco monoespaçado ou diagrama simples), processo (timeline curta), aprendizados, galeria (grid + lightbox shadcn `Dialog`), placeholder de vídeo (aspect-video com botão play), links. `head()` derivado do mock. 404 se slug não existir.
- **Experiência**: timeline vertical com dot âmbar, cada item com empresa, cargo, período mono, descrição, tech badges.
- **Formação**: mesma timeline visual, itens de universidade + cursos + certificações.
- **Contato**: formulário visual (Input/Textarea shadcn) com validação client-side apenas (react-hook-form + zod), botão de envio faz toast "mock" via `sonner`; ao lado, cards com email/GitHub/LinkedIn copiáveis.
- **Footer**: nome, links sociais, ano dinâmico, aviso "Built with…".

## Imagens

Geradas via `imagegen` e salvas em `src/assets/`:
- Avatar do hero (retrato estilizado neutro).
- 6 capas de projeto (mock, estilo abstrato coerente).
- 6 imagens de galeria (2 por projeto principal, resto reaproveita).
- 1 og-image genérica para home.

## SEO / performance / a11y

- `head()` por rota (title, description, og:title/description/type/image, twitter:card, canonical relativo, `og:url`).
- JSON-LD `Person` no `__root.tsx`; `CreativeWork`/`Article` no detalhe de projeto.
- `sitemap.xml` dinâmico incluindo `/` e cada `/projects/[slug]` dos mocks; `robots.txt` com `Allow: /`.
- `<main>` único por rota; headings hierárquicos; `aria-label` em botões só-ícone; foco visível âmbar; contraste AA garantido pelos tokens; `min-h-11 min-w-11` em CTAs mobile; `aspect-*` em imagens; lazy `loading="lazy"` em galeria e cards abaixo da fold.
- Sem `useEffect` para dados — conteúdo é estático mockado.

## Tokens (src/styles.css)

Sobrescrevo `:root` e `.dark` com paleta âmbar/carbono em `oklch`, adiciono `--accent-glow`, `--gradient-radial`, `--shadow-elegant`; app fica em `.dark` por padrão via classe no `<html>`.

## Detalhes técnicos

- `Link` do `@tanstack/react-router` com `params={{ slug }}` para detalhes — nunca template string.
- Scroll suave nativo + `scrollRestoration` já ligado no router.
- `Framer Motion` com `LazyMotion` + `domAnimation` para bundle menor; variants centralizados em `src/lib/motion.ts`.
- `useReducedMotion` desliga transformações grandes.
- Sem server functions, sem integração externa.

## Fora do escopo (agora)

Envio real de formulário, blog, i18n, dark/light toggle (já é dark-only), analytics.

Ao aprovar, começo pelas constantes + tokens + navbar/hero, depois seções, depois rota de detalhe, e por fim SEO/sitemap.

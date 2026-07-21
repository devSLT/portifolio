export const navSections = [
  { id: "hero", label: "Início" },
  { id: "about", label: "Sobre" },
  { id: "tech", label: "Tecnologias" },
  { id: "projects", label: "Projetos" },
  { id: "experience", label: "Experiência" },
  { id: "education", label: "Formação" },
  { id: "contact", label: "Contato" },
] as const;

export type SectionId = (typeof navSections)[number]["id"];

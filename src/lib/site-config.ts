export type Service = {
  slug: string;
  title: string;
  summary: string;
  content: string;
};

export const siteConfig = {
  name: " Dr. Carlos Mendes",
  url: "https://www.seu-dominio.com.br",
  description:
    "Atendimento ortopedico especializado com foco em diagnostico preciso, tratamento individualizado e recuperacao funcional.",
  keywords: [
    "ortopedista",
    "clinica ortopedica",
    "traumatologia",
    "tratamento ortopedico",
    "saude musculoesqueletica",
  ],
} as const;

export const services: Service[] = [
  {
    slug: "coluna",
    title: "Tratamento de Coluna",
    summary:
      "Avaliacao e acompanhamento de dores cervicais, toracicas e lombares.",
    content:
      "Atendimento focado em alivio da dor, melhora da mobilidade e reabilitacao progressiva com plano terapeutico personalizado.",
  },
  {
    slug: "joelho",
    title: "Especialidade em Joelho",
    summary:
      "Cuidado para lesoes ligamentares, meniscais e desgaste articular.",
    content:
      "Diagnostico completo e condutas modernas para recuperar estabilidade, funcao e desempenho nas atividades diarias.",
  },
  {
    slug: "ombro",
    title: "Tratamento de Ombro",
    summary:
      "Condicoes como tendinites, bursites e instabilidades do ombro.",
    content:
      "Abordagem clinica e cirurgica quando necessario, priorizando retorno seguro ao movimento sem dor.",
  },
];

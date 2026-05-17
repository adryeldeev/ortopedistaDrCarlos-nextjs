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
    "Atendimento ortopédico especializado com foco em diagnóstico preciso, tratamento individualizado e recuperação funcional.",
  keywords: [
    "ortopedista",
    "clínica ortopédica",
    "traumatologia",
    "tratamento ortopédico",
    "saúde musculoesquelética",
  ],
} as const;

export const services: Service[] = [
  {
    slug: "coluna",
    title: "Tratamento de Coluna",
    summary:
      "Avaliação e acompanhamento de dores cervicais, torácicas e lombares.",
    content:
      "Atendimento focado em alívio da dor, melhora da mobilidade e reabilitação progressiva com plano terapêutico personalizado.",
  },
  {
    slug: "joelho",
    title: "Especialidade em Joelho",
    summary:
      "Cuidado para lesões ligamentares, meniscais e desgaste articular.",
    content:
      "Diagnóstico completo e condutas modernas para recuperar estabilidade, função e desempenho nas atividades diárias.",
  },
  {
    slug: "ombro",
    title: "Tratamento de Ombro",
    summary:
      "Condições como tendinites, bursites e instabilidades do ombro.",
    content:
      "Abordagem clínica e cirúrgica quando necessário, priorizando retorno seguro ao movimento sem dor.",
  },
];

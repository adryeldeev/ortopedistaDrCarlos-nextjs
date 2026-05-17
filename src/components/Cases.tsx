import React from 'react'
import Image from 'next/image'

const cases = [
  {
    image: '/case1.jpg',
    alt: 'Paciente voltando a praticar esporte apos tratamento ortopedico',
    title: 'Do joelho lesionado ao retorno em quadra',
    description:
      'Depois de meses com dor e inseguranca para saltar, o paciente retomou os treinos com um plano progressivo e seguro.',
    result: 'Voltou a jogar em nivel competitivo sem dor limitante.',
  },
  {
    image: '/case2.jpg',
    alt: 'Paciente sorrindo durante viagem apos recuperacao da mobilidade',
    title: 'Recuperou a confianca para viajar novamente',
    description:
      'Com dor cronica na lombar, atividades simples viraram desafio. A abordagem individualizada trouxe estabilidade e alivio.',
    result: 'Conseguiu voltar a viajar e caminhar longas distancias com conforto.',
  },
  {
    image: '/case3.jpg',
    alt: 'Paciente comemorando conquista pessoal apos reabilitacao ortopedica',
    title: 'Vitoria apos um processo de reabilitacao consistente',
    description:
      'A evolucao aconteceu em etapas, com acompanhamento proximo e ajustes no tratamento conforme a resposta clinica.',
    result: 'Retomou rotina ativa e metas pessoais com mais liberdade de movimento.',
  },
]

const Cases = () => {
  return (
    <section id="cases" className="bg-white py-20">
      <div className="mx-auto w-full max-w-[1216px] px-8">
        <div className="mb-12 flex flex-col items-center gap-3 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-600">Cases</p>
          <h2 className="text-3xl font-extrabold text-zinc-900 sm:text-4xl">
            Historias reais de superacao
          </h2>
          <p className="max-w-3xl text-zinc-600">
            Cada caso representa uma conquista apos dor, disciplina e tratamento correto.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {cases.map((item) => (
            <article
              key={item.title}
              className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-60 w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              </div>

              <div className="space-y-3 p-6">
                <h3 className="text-xl font-bold text-zinc-900">{item.title}</h3>
                <p className="text-sm leading-7 text-zinc-600">{item.description}</p>
                <p className="rounded-xl bg-teal-50 px-4 py-3 text-sm font-semibold text-teal-800">
                  Resultado: {item.result}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Cases

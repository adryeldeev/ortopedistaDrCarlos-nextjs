import React from 'react'

const passos = [
  {
    title: 'Agende o seu horário',
    description:
      'Clique no botão e fale direto com nossa equipe pelo WhatsApp.',
  },
  {
    title: 'Avaliação personalizada',
    description:
      'No dia da consulta, investigamos a causa real da sua dor.',
  },
  {
    title: 'Recupere sua mobilidade',
    description:
      'Iniciamos o tratamento focado em devolver sua liberdade.',
  },
]

const PlanoEmPassos = () => {
  return (
    <section id="plano" className="bg-zinc-900 py-14 text-white">
      <div className="mx-auto w-full max-w-[1216px] px-8">
        <div className="mb-10 text-center">
          <p className="text-sm md:text-3xl font-semibold uppercase tracking-widest text-teal-300">
            O Plano em 3 Passos
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {passos.map((passo, index) => (
            <article
              key={passo.title}
              className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-teal-500 text-lg font-extrabold text-white">
                {index + 1}
              </div>
              <h3 className="text-xl font-bold text-white">{passo.title}</h3>
              <p className="mt-2 text-sm leading-7 text-zinc-200">{passo.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PlanoEmPassos
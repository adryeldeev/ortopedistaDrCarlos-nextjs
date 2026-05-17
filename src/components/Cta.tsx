import React from 'react'
import Link from 'next/link'

const Cta = () => {
  return (
    <section id="cta" className="bg-zinc-900 py-20 text-white">
      <div className="mx-auto w-full max-w-[1216px] px-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-r from-zinc-900 via-zinc-800 to-teal-900 p-8 sm:p-12">
          <div className="absolute -left-12 -top-12 h-40 w-40 rounded-full bg-teal-500/20 blur-2xl" />
          <div className="absolute -bottom-12 -right-12 h-44 w-44 rounded-full bg-white/10 blur-2xl" />

          <div className="relative z-10 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-300">
                Hora de dar o próximo passo
              </p>
              <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">
                Sua mobilidade pode começar a mudar hoje
              </h2>
              <p className="text-zinc-200">
                Fale com nossa equipe e agende sua avaliação para descobrir a causa real da sua dor.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link
                href="#agendar"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-teal-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-teal-400"
              >
                Agendar no WhatsApp
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Cta

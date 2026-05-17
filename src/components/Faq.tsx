import React from 'react'

const perguntas = [
  {
    question: 'O consultorio atende convenios?',
    answer:
      'Atendemos de forma particular, com possibilidade de reembolso de acordo com o seu plano. Nossa equipe orienta voce com os documentos necessarios.',
  },
  {
    question: 'Onde fica a clinica?',
    answer:
      'Estamos em regiao de facil acesso, com opcoes de estacionamento proximas para tornar sua visita mais pratica e tranquila.',
  },
  {
    question: 'Preciso levar exames antigos na primeira consulta?',
    answer:
      'Sim. Se voce tiver exames anteriores, leve todos. Eles ajudam a entender melhor sua evolucao e a acelerar um diagnostico preciso.',
  },
  {
    question: 'Em quanto tempo comeco a sentir melhora?',
    answer:
      'O tempo varia conforme o quadro de cada paciente, mas nosso foco e aliviar a dor com seguranca e devolver sua mobilidade o quanto antes.',
  },
]

const Faq = () => {
  return (
    <section id="faq" className="bg-zinc-50 py-20">
      <div className="mx-auto w-full max-w-[960px] px-8">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-600">FAQ</p>
          <h2 className="mt-2 text-3xl font-extrabold text-zinc-900 sm:text-4xl">
            Duvidas frequentes
          </h2>
        </div>

        <div className="space-y-4">
          {perguntas.map((item) => (
            <details
              key={item.question}
              className="group rounded-2xl border border-zinc-200 bg-white p-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold text-zinc-900">
                {item.question}
                <span className="text-2xl leading-none text-teal-600 transition group-open:rotate-45">+</span>
              </summary>
              <p className="pt-3 text-sm leading-7 text-zinc-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Faq
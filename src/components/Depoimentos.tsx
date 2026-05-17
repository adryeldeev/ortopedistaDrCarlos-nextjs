import React from 'react'

const depoimentos = [
  {
    quote:
      'Achei que teria que parar de correr por causa do joelho. O Dr. Carlos fez um diagnostico preciso e hoje estou sem dor.',
    author: 'Roberto S.',
  },
  {
    quote:
      'Excelente atendimento. Consegui voltar a fazer minhas atividades no jardim sem o incomodo constante nas costas.',
    author: 'Maria L.',
  },
  {
    quote:
      'Cheguei com dor no ombro ha meses e em poucas semanas ja senti diferenca real no dia a dia.',
    author: 'Fernanda A.',
  },
  {
    quote:
      'Fui atendido com calma e clareza. Entendi meu problema e iniciei um tratamento que realmente funcionou.',
    author: 'Paulo M.',
  },
  {
    quote:
      'Depois da avaliacao personalizada, voltei a caminhar sem medo de travar a lombar durante o trabalho.',
    author: 'Juliana R.',
  },
  {
    quote:
      'Gostei muito da atencao em cada etapa. Hoje consigo subir escadas e brincar com meus netos sem dor.',
    author: 'Carlos V.',
  },
]

const Depoimentos = () => {
  return (
    <section id="depoimentos" className="bg-white py-20">
      <div className="mx-auto w-full max-w-[1216px] px-8">
        <div className="mb-12 flex flex-col items-center gap-3 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-600">
            Depoimentos
          </p>
          <h2 className="text-3xl font-extrabold text-zinc-900 sm:text-4xl">
            A transformacao na vida dos nossos pacientes
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {depoimentos.map((item) => (
            <article
              key={item.author}
              className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-lg"
            >
              <p className="text-sm leading-7 text-zinc-700">&ldquo;{item.quote}&rdquo;</p>
              <p className="mt-4 text-sm font-bold text-zinc-900">{item.author}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Depoimentos
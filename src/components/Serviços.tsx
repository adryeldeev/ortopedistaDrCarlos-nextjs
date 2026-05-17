import React from 'react'
import Image from 'next/image'

const servicos = [
  {
    img: '/senhoraFeliz.jpg',
    alt: 'Tratamento dor crônica',
    title: 'Tratamento dor crônica',
    desc: 'Abordagens personalizadas para aliviar a dor crônica e melhorar a qualidade de vida.',
  },
  {
    img: '/ortopediaEsportiva.jpg',
    alt: 'Ortopedia esportiva',
    title: 'Ortopedia esportiva',
    desc: 'Tratamento especializado para lesões esportivas e prevenção de lesões futuras.',
  },
  {
    img: '/servico3.jpg',
    alt: 'Cirurgia Minimamente Invasiva',
    title: 'Cirurgia Minimamente Invasiva',
    desc: 'Procedimentos cirúrgicos avançados com recuperação rápida e mínima invasão.',
  },
  {
    img: '/servico4.jpg',
    alt: 'Check-up osteoarticular',
    title: 'Check-up osteoarticular',
    desc: 'Avaliação completa para diagnóstico preciso e plano de tratamento personalizado.',
  },
]

const Servicos = () => {
  return (
    <section id="servicos" className="py-20 bg-zinc-50">
      <div className="mx-auto w-full max-w-[1216px] px-8">

        {/* Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-14">
          <p className="text-teal-600 text-sm font-semibold uppercase tracking-widest">
            O que tratamos
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900">
            Nossos Serviços
          </h2>
          <p className="text-zinc-500 text-lg max-w-xl">
            Soluções ortopédicas completas para cada fase do seu tratamento.
          </p>
        </div>

        {/* Grid 2×2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {servicos.map((s) => (
            <div
              key={s.title}
              className="group bg-white rounded-2xl overflow-hidden border border-zinc-100 hover:shadow-xl transition-shadow duration-300"
            >
              {/* Imagem */}
              <div className="relative w-full h-56 overflow-hidden">
                <Image
                  src={s.img}
                  alt={s.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500 brightness-90 group-hover:brightness-100"
                />
                {/* Linha teal no topo */}
                <div className="absolute top-0 left-0 w-full h-1 bg-teal-500" />
              </div>

              {/* Texto */}
              <div className="p-6 flex flex-col gap-2">
                <h3 className="text-lg font-bold text-zinc-900">{s.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{s.desc}</p>
               
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Servicos
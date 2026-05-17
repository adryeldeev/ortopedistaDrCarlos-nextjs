import React from 'react'

const stats = [
  { value: '+15', label: 'Anos de experiência' },
  { value: '+10k', label: 'Pacientes atendidos' },
  { value: '98%', label: 'De satisfação' },
  { value: '+3k', label: 'Cirurgias realizadas' },
]

const Autoridade = () => {
  return (
    <section className="py-10 bg-white border-b border-zinc-100">
      <div className="mx-auto w-full max-w-[1216px] px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center text-center gap-1">
              <span className="text-3xl sm:text-4xl font-extrabold text-teal-500">{stat.value}</span>
              <span className="text-zinc-500 text-sm">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Autoridade
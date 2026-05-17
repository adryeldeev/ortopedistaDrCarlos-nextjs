import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import drRicardoMendes from '../../public/drRicardoMendes.png'

const selos = ['Sao Paulo Ortopedia', 'Medicina USP']

const Sobre = () => {
    return (
        <section id="sobre" className="bg-zinc-50 py-20">
            <div className="mx-auto w-full max-w-[1216px]  px-6 py-8  sm:px-8 sm:py-10">
                <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
                    <div className="relative overflow-hidden rounded-2xl">
                        <Image
                            src={drRicardoMendes}
                            alt="Dr. Carlos Mendes"
                            width={720}
                            height={880}
                            loading="eager"
                            className="h-full w-full object-cover"
                        />
                    </div>

                    <div className="space-y-6">
                        <div className="space-y-2">
                            <h2 className="text-3xl font-extrabold  tracking-wide text-black-950 sm:text-4xl">
                                Dr. Carlos Mendes
                            </h2>
                            <p className="text-xl font-semibold  tracking-wide text-teal-700 sm:text-2xl">
                                Ortopedia e Traumatologia
                            </p>
                        </div>

                        <p className="text-2xl font-semibold  leading-tight text-gray-700 sm:text-3xl">
                            A minha jornada para devolver sua liberdade de movimento
                        </p>

                        <div className="space-y-4 border-t border-zinc-200 pt-6 text-base leading-relaxed text-zinc-700 sm:text-lg">
                            <p>
                                Olá, Sou Dr. Carlos Mendes. Minha paixao pela ortopedia nasceu do desejo de ver meus pacientes recuperarem a alegria de se moverem sem limitacoes.
                            </p>
                            <p>
                                Com mais de 15 anos de dedicacao e especializacao em tecnicas minimamente invasivas, meu compromisso e fornecer nao apenas tratamentos avancados, mas uma abordagem humana e personalizada que respeita sua historia e objetivos.
                            </p>
                            <p>
                                Acredito que a medicina verdadeira combina excelencia tecnica com empatia constante.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 border-t border-zinc-200 pt-5">
                            <p className="text-sm font-medium text-zinc-600">CRM: 12345 / RQE: 67890</p>

                            <div className="flex items-center gap-3">
                                {selos.map((selo) => (
                                    <div
                                        key={selo}
                                        className="rounded-full border border-teal-200 bg-teal-50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-teal-800"
                                    >
                                        {selo}
                                    </div>
                                ))}
                            </div>

                            <div className="ml-auto flex flex-wrap gap-3">
                                <Link
                                    href="#agendar"
                                    className="inline-flex items-center justify-center rounded-full bg-teal-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-teal-800"
                                >
                                    Agendar minha consulta
                                </Link>
                                <Link
                                    href="#contato"
                                    className="inline-flex items-center justify-center rounded-full border border-teal-700 px-6 py-3 text-sm font-bold text-teal-700 transition hover:bg-teal-50"
                                >
                                    Falar com a clinica
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Sobre
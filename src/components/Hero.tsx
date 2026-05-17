'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { siteConfig } from '@/lib/site-config'

const Hero = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-transparent px-3 pb-5 pt-3 sm:px-6 sm:pb-8 sm:pt-5">
      <div className="relative mx-auto w-full max-w-[1216px] overflow-hidden rounded-[28px] border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.35)] sm:rounded-[36px] lg:max-w-none">
        {/* Background image */}
        <Image
          src="/imgHero.png"
          alt="Ortopedista atendendo paciente"
          fill
          className="object-cover object-[72%_24%] scale-[0.88] brightness-75 sm:object-[68%_24%] sm:scale-93 sm:brightness-90 md:object-center md:scale-95 lg:object-[center_5%] rounded-[28px] sm:rounded-[36px]"
          priority
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/58 to-black/35 md:to-transparent" />

        {/* Conteúdo */}
        <div className="relative z-10 flex min-h-[580px] flex-col sm:min-h-[540px] lg:min-h-[700px]">

          {/* Navbar */}
          <nav className="w-full pb-2 pt-3 sm:pt-5">
            <div className="mx-auto w-full max-w-[1216px] px-4 sm:px-7">
              <div className="relative flex items-center justify-between rounded-full border border-zinc-200 bg-white px-3 py-2 shadow-md sm:px-4">
              <div className="flex items-center justify-between gap-5 lg:gap-7">
                <span className="max-w-[100%] text-[12px] font-bold tracking-tight text-zinc-900 sm:text-base md:text-lg">
                  {siteConfig.name}
                </span>
              </div>

                <div className="absolute left-1/2 hidden -translate-x-1/2 items-center justify-center gap-5 lg:flex">
                  <Link href="#servicos" className="text-zinc-600 hover:text-zinc-900 text-sm font-medium transition">
                    Serviços
                  </Link>
                  <Link href="#sobre" className="text-zinc-600 hover:text-zinc-900 text-sm font-medium transition">
                    Dr. Carlos
                  </Link>
                  <Link href="#plano" className="text-zinc-600 hover:text-zinc-900 text-sm font-medium transition">
                    Plano
                  </Link>
                  <Link href="#depoimentos" className="text-zinc-600 hover:text-zinc-900 text-sm font-medium transition">
                    Depoimentos
                  </Link>
                  <Link href="#cases" className="text-zinc-600 hover:text-zinc-900 text-sm font-medium transition">
                    Cases
                  </Link>
                  <Link href="#faq" className="text-zinc-600 hover:text-zinc-900 text-sm font-medium transition">
                    FAQ
                  </Link>
                </div>

                <div className="flex items-center gap-2 lg:hidden">
                  <Link
                    href="#agendar"
                    className="inline-flex rounded-full bg-teal-500 px-3.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-teal-400"
                  >
                    Agendar
                  </Link>
                  <button
                    type="button"
                    aria-label="Abrir menu"
                    aria-expanded={isMenuOpen}
                    onClick={() => setIsMenuOpen((prev) => !prev)}
                    className="flex h-8 w-8 flex-col items-center justify-center gap-1 rounded-full border border-zinc-300 bg-zinc-100 text-zinc-700 transition hover:bg-zinc-200"
                  >
                    <span className="h-[1.5px] w-3.5 bg-zinc-700" />
                    <span className="h-[1.5px] w-3.5 bg-zinc-700" />
                    <span className="h-[1.5px] w-3.5 bg-zinc-700" />
                  </button>
                </div>
                <Link
                  href="#agendar"
                  className="hidden rounded-full bg-teal-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-teal-400 lg:inline-flex"
                >
                  Agendar Consulta
                </Link>
              </div>

              {isMenuOpen ? (
                <div className="mt-2 lg:hidden">
                  <div className="rounded-xl border border-zinc-200 bg-white p-3 shadow-md">
                    <div className="flex flex-col gap-2 text-sm text-zinc-700">
                      <Link href="#servicos" onClick={() => setIsMenuOpen(false)} className="rounded-md px-2 py-1.5 transition hover:bg-zinc-100">
                        Serviços
                      </Link>
                      <Link href="#sobre" onClick={() => setIsMenuOpen(false)} className="rounded-md px-2 py-1.5 transition hover:bg-zinc-100">
                        Dr. Carlos
                      </Link>
                      <Link href="#plano" onClick={() => setIsMenuOpen(false)} className="rounded-md px-2 py-1.5 transition hover:bg-zinc-100">
                        Plano
                      </Link>
                      <Link href="#depoimentos" onClick={() => setIsMenuOpen(false)} className="rounded-md px-2 py-1.5 transition hover:bg-zinc-100">
                        Depoimentos
                      </Link>
                      <Link href="#cases" onClick={() => setIsMenuOpen(false)} className="rounded-md px-2 py-1.5 transition hover:bg-zinc-100">
                        Cases
                      </Link>
                      <Link href="#faq" onClick={() => setIsMenuOpen(false)} className="rounded-md px-2 py-1.5 transition hover:bg-zinc-100">
                        FAQ
                      </Link>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </nav>

          {/* Hero Content */}
          <div className="mt-auto -translate-y-20 pb-5 sm:translate-y-0 sm:pb-8 lg:pb-12">
            <div className="mx-auto w-full max-w-[1216px] px-4 sm:px-10">
              <div className="flex max-w-[540px] flex-col gap-2.5 sm:gap-4 lg:-translate-y-12">
                <div className="-translate-y-8 space-y-3 sm:-translate-y-10 sm:space-y-4 lg:-translate-y-26 lg:space-y-5">
                  <p className="text-[10px]  font-semibold uppercase tracking-[0.2em] text-teal-400 sm:text-sm">
                    Você não precisa conviver com a dor
                  </p>

                  <h1 className="text-[1.7rem] font-extrabold leading-[1.12] text-white sm:text-4xl lg:text-4xl">
                    Alivie a Dor,
                    <br />
                    Recupere seu <em className="not-italic text-teal-400">Movimento</em>
                  </h1>

                  <p className="max-w-[34ch] text-[13px] leading-7 text-white/80 sm:max-w-[48ch] sm:text-base sm:leading-8">
                    Cuidado ortopédico especializado com diagnóstico preciso e tratamento
                    individualizado para você voltar a fazer o que ama.
                  </p>
                </div>

                <div className="flex w-full flex-col mt-8 gap-2 pt-1 sm:w-auto sm:flex-row sm:gap-2.5">
                  <Link
                    href="#agendar"
                    className="inline-flex w-full items-center justify-center rounded-full bg-teal-500 px-5 py-2 text-[11px] font-semibold text-white shadow-lg transition hover:bg-teal-400 sm:w-auto sm:px-6 sm:py-2.5 sm:text-xs"
                  >
                    Agendar Consulta
                  </Link>
                  <Link
                    href="#servicos"
                    className="inline-flex w-full items-center justify-center rounded-full border border-white/40 px-5 py-2 text-[11px] font-semibold text-white transition hover:border-white hover:bg-white/10 sm:w-auto sm:px-6 sm:py-2.5 sm:text-xs"
                  >
                    Nossos Serviços
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Hero
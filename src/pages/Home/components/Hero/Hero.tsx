import { useState } from 'react'
import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { BookDemoModal } from '../BookDemoModal'
import { LogoMarquee } from '../LogoMarquee'
import { NetworkDiagram } from '../NetworkDiagram'
import { SearchForm } from '../SearchForm'
import type { HeroProps } from './types'

export function Hero({ onSearch }: HeroProps) {
  const [demoOpen, setDemoOpen] = useState(false)

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <Container className="pb-12 pt-28 sm:pt-32 md:pt-40 lg:pb-16 lg:pt-48">
        <div className="grid items-center gap-14 md:grid-cols-2 md:gap-8 lg:gap-16">
          <article className="max-w-xl">
            <header>
              <h1
                id="hero-title"
                className="text-[2.75rem] font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[4.5rem]"
              >
                <span className="block">Find royalties</span>{' '}
                <span className="block">
                  you’re <em className="not-italic text-brand">owed</em>.
                </span>
              </h1>
              <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-zinc-400 sm:text-[1.2rem]">
                Monetunes scans 200+ collection societies to find black box royalties that belong to you. Keep 100%
                ownership.
              </p>
            </header>

            <SearchForm onSearch={onSearch} className="animate-fade-up mt-9 block [animation-delay:0.15s]" />

            <p className="mt-6 flex flex-wrap items-center gap-3 text-[15px] text-zinc-400">
              Label, publisher or manager?
              <Button variant="secondary" size="sm" aria-haspopup="dialog" onClick={() => setDemoOpen(true)}>
                Book a demo
              </Button>
            </p>
          </article>

          <div className="w-full md:justify-self-end">
            <NetworkDiagram />
          </div>
        </div>

        <LogoMarquee className="mt-16 md:mt-20" />
      </Container>

      <BookDemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </section>
  )
}

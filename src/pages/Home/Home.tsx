import { Hero } from './components/Hero'
import type { HomeProps } from './types'

export function Home({ onSearch }: HomeProps) {
  return (
    <main>
      <Hero onSearch={onSearch} />
    </main>
  )
}

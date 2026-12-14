import type { HeroProps } from './components/Hero'

export interface HomeProps extends Pick<HeroProps, 'onSearch'> {}

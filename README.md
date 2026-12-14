# Monetunes: hero section rebuild

A rebuild of the [monetunes.com](https://monetunes.com) homepage hero in **React + TypeScript + Tailwind CSS v4**, with **Framer Motion** for the network diagram animation (everything else is plain CSS). Built with Vite.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

## Structure

```
src/
  App.tsx                     renders the Home page
  components/                 shared across pages
    Button/                   primary / secondary / ghost; sm–lg + icon sizes; sheen; loading; renders <a> with href
    Container/                page max-width + side padding, as any sectioning element
    SectionLabel/             small uppercase label (p, span or a heading)
    Icon/                     Search, Close, Clock, Users (one file each, on a shared Svg). Decorative unless given a title
    TextField/                labelled input (label can be visually hidden), leading icon, invalid state
    Marquee/                  seamless infinite scroller; the copy is aria-hidden; pauses on hover
    Modal/                    native <dialog>: Esc, backdrop click, × button, scroll lock, sizes
    Tag/                      small metadata label with an optional icon (span or li)
    AvatarStack/              overlapping initials avatars, with full names for screen readers
    LogoMark/                 the Monetunes mark (public/logo-512.png), with a white variant
  types/                      shared base types: ClassNameProps, ChildrenProps, PolymorphicProps, DialogProps, Identifiable
  utils/cx.ts                 class-name joiner
  pages/
    Home/
      Home.tsx                <main> landmark containing the hero
      components/             used only by Home
        Hero/                 <section> with the h1, intro copy, search, diagram, strip and demo popup
        SearchForm/           <search> + <form>; empty-submit shake, busy state
        NetworkDiagram/       <figure> + <figcaption>; societies as a <ul>; Framer Motion
          components/         the society marks: WordMark, PrsMark, GemaMark, JasracMark, CountMark
        LogoMarquee/          <section> with an <h2>; looping society strip
        BookDemoModal/        booking content in a Modal: <header>, a <nav> of meeting links, <time> durations
          components/
            MeetingLink/      one meeting option: title, description, duration and kind tags, hosts
  test/                       Vitest setup (jsdom stand-ins for <dialog> and matchMedia) + helpers
```

Each component folder follows one pattern. A file holds at most one component; a component's own sub-components live in a nested `components/` folder.

| File | Purpose |
| --- | --- |
| `Name.tsx` | the component |
| `types.ts` | its props and domain types, built on the shared base types |
| `Name.test.tsx` | tests (Vitest + Testing Library) |
| `constants.ts(x)` | fixed values and default content (class maps, sizes, timings, default lists), where there are any |
| `utils.ts` | pure helpers, where there are any |
| `index.ts` | the public exports |

`@/` is an import alias for `src/`.

## Tests

```bash
npm test             # run once
npm run test:watch   # watch mode
npm run coverage
```

The tests check behaviour and accessible structure through roles and names. They cover:

- landmarks and headings
- the search flow: empty submit, trimmed query, busy state, timer cleanup
- the shared Modal: open and close with the button, Esc and a backdrop click (the demo popup's tests cover only its content)
- reduced-motion handling in the diagram
- the diagram geometry helpers

## Responsive approach

- **Mobile (<768px):** a single column. The form controls stack, and the diagram sits below the copy.
- **Tablet (768–1023px):** two columns like the live site's iPad layout. The headline wraps over three lines and the form stays stacked.
- **Desktop (≥1024px):** the input and button sit on one row.
- The diagram works in one 580×365 coordinate space. Nodes are positioned in percentages and the marks inside them are sized with container-query units (`cqw`), so the whole diagram scales as one unit at any width. It needs no breakpoint-specific code.

## Animation

- **On load (CSS):** the text is static. Only the search form fades up, then the society strip below it.
- **Diagram build-in (Framer Motion):** the hub springs in first. The society nodes pop in one after another, and the connector lines draw themselves.
- **Data-flow loop (Framer Motion):** red pulses run from every society into the hub, alternating left and right. Each node's border glows as a pulse passes, and the hub "breathes" with a soft glow.
- **Small touches (CSS):** the CTA has a periodic sheen plus hover and tap feedback. Submitting an empty form shakes the input. The marquee loops forever and pauses on hover.
- **Accessibility:** `prefers-reduced-motion` is respected everywhere. The CSS animations are switched off in a media query. The diagram uses `MotionConfig reducedMotion="user"` and skips its looping pulses.

## Notes

- The society logos are styled text wordmarks, not the real logo files, so no third-party trademark assets are bundled. To use the real ones, swap in SVGs.
- The meeting options in the demo popup link to `#`. Point them at the real booking URLs. Hosts are shown as initials, not photos.
- The search form is UI only. It shows a short "Searching…" state and has no backend.

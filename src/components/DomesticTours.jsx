import { DOMESTIC } from '../data/packages'
import { inquire } from '../data/site'
import { Eyebrow, ImageReveal, Reveal, SafeImg, TextLink } from './ui'

const num = (n) => String(n + 1).padStart(2, '0')
const open = (p) => inquire(`I'd like details on the ${p.name} tour package.`)

// Two full-width features that alternate sides…
function Feature({ p, n, flip }) {
  return (
    <article className="mt-20 grid items-center gap-8 md:mt-32 lg:grid-cols-12 lg:gap-14">
      <ImageReveal className={`zoom aspect-[16/11] lg:col-span-8 ${flip ? 'lg:order-2' : ''}`}><SafeImg src={p.img} alt={p.name} className="h-full w-full object-cover" /></ImageReveal>
      <div className={`lg:col-span-4 ${flip ? 'lg:order-1' : ''}`}>
        <Reveal as="span" className="block font-serif text-7xl leading-none text-leaf/30">{num(n)}</Reveal>
        <Reveal as="h3" className="mt-4 font-serif text-5xl md:text-6xl leading-none text-charcoal">{p.name}</Reveal>
        <Reveal as="p" className="mt-5 text-sm text-charcoal/65">{p.duration}</Reveal>
        <Reveal as="p" className="mt-1 text-charcoal/80">From <span className="font-medium text-leaf-deep">${p.price}</span> per person</Reveal>
        <Reveal className="mt-6"><TextLink onClick={() => open(p)}>View package</TextLink></Reveal>
      </div>
    </article>
  )
}

export default function DomesticTours() {
  const [a, b, ...rest] = DOMESTIC
  const drop = ['md:mt-0', 'md:mt-20', 'md:mt-8']
  return (
    <section id="domestic" className="bg-mist px-5 md:px-10 py-24 md:py-40">
      <div className="mx-auto max-w-[84rem]">
        <header className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal><Eyebrow>Domestic tours</Eyebrow></Reveal>
            <Reveal as="h2" className="mt-6 font-serif text-5xl md:text-8xl leading-[0.95] text-charcoal">Discover the <em className="text-leaf">Philippines</em>.</Reveal>
          </div>
          <Reveal as="p" className="text-sm leading-relaxed text-charcoal/65 lg:col-span-4 lg:col-start-9">Five Philippine getaways. Prices are starting rates per person in USD, taxes included, as listed on our current site; final rates are confirmed on inquiry.</Reveal>
        </header>

        <Feature p={a} n={0} />
        <Feature p={b} n={1} flip />

        {/* …then a staggered trio of portraits */}
        <ul className="mt-24 grid gap-x-8 gap-y-16 md:mt-36 md:grid-cols-3">
          {rest.map((d, k) => (
            <li key={d.name} className={drop[k % 3]}>
              <ImageReveal className="zoom aspect-[3/4]"><SafeImg src={d.img} alt={d.name} className="h-full w-full object-cover" /></ImageReveal>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <Reveal as="h3" className="font-serif text-4xl leading-none text-charcoal"><span className="mr-3 text-base text-leaf/70">{num(k + 2)}</span>{d.name}</Reveal>
              </div>
              <Reveal as="p" className="mt-3 text-sm text-charcoal/65">{d.duration}</Reveal>
              <Reveal as="p" className="mt-1 text-charcoal/80">From <span className="font-medium text-leaf-deep">${d.price}</span> per person</Reveal>
              <Reveal><TextLink className="mt-3" onClick={() => open(d)}>View package</TextLink></Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

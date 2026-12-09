import { ArrowUpRight } from 'lucide-react'
import { ICONS } from '../data/icons'
import { SERVICES, inquire } from '../data/site'
import { DOMESTIC, INTERNATIONAL } from '../data/packages'
import { Heading, ParallaxImg, Reveal } from './ui'

// Flights and hotels get a full-bleed diptych; the remaining services follow as a quiet index.
const FEATURED = {
  'Flight Booking': { label: 'Flights', photo: INTERNATIONAL.find((p) => p.name === 'Japan')?.img || INTERNATIONAL[0].img },
  'Hotel Booking': { label: 'Hotels', photo: DOMESTIC.find((p) => p.name === 'Bohol')?.img || DOMESTIC[0].img },
}
const ask = (name) => inquire(`I'd like to ask about your ${name} service.`)

export default function Services() {
  const featured = SERVICES.filter(([n]) => FEATURED[n]), rest = SERVICES.filter(([n]) => !FEATURED[n])
  return (
    <section id="services" className="bg-paper pt-24 md:pt-40">
      <div className="mx-auto max-w-[84rem] px-5 md:px-10">
        <Heading eyebrow="Flights and hotels" sub="Flight booking, customized tour packages, hotel booking, visa and passport assistance, so planning is easy for business and leisure travelers.">Flights and hotels, <em className="text-leaf">arranged</em>.</Heading>
      </div>
      <div className="mt-16 grid lg:grid-cols-2">
        {featured.map(([name, icon, desc]) => {
          const f = FEATURED[name], Icon = ICONS[icon]
          return (
            <button key={name} type="button" onClick={() => ask(name)} className="zoom group relative block min-h-[30rem] overflow-hidden text-left text-white cursor-pointer md:min-h-[42rem]">
              <ParallaxImg src={f.photo} alt="" className="absolute inset-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/10" />
              <div className="absolute inset-x-0 bottom-0 p-8 md:p-14">
                <Icon size={28} strokeWidth={1.25} />
                <p className="mt-5 font-serif text-6xl leading-none md:text-8xl">{f.label}</p>
                <p className="mt-4 max-w-xs text-white/85">{desc}</p>
                <span className="mt-7 inline-flex items-center gap-2 border-b border-white/50 pb-1 text-sm transition-colors group-hover:border-white">Ask about {f.label.toLowerCase()} <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
              </div>
            </button>
          )
        })}
      </div>
      <div className="mx-auto max-w-[84rem] px-5 md:px-10 py-24 md:py-32">
        <Reveal as="p" className="mb-10 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-charcoal/60">Also from MYTRIPS</Reveal>
        <ul className="grid gap-x-14 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map(([name, icon, desc]) => {
            const Icon = ICONS[icon]
            return (
              <li key={name}>
                <button type="button" onClick={() => ask(name)} className="group grid w-full grid-cols-[auto_1fr_auto] items-start gap-4 border-t border-line py-7 text-left cursor-pointer">
                  <Icon size={20} strokeWidth={1.5} className="mt-2 text-leaf" />
                  <span><span className="block font-serif text-3xl leading-tight text-charcoal transition-colors group-hover:text-leaf-deep">{name}</span><span className="mt-1 block text-sm text-charcoal/65">{desc}</span></span>
                  <ArrowUpRight size={18} className="mt-2 text-charcoal/30 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-leaf" />
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

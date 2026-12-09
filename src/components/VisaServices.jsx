import { motion } from 'framer-motion'
import { VISAS, inquire } from '../data/site'
import { fadeUp, stagger, view } from '../animations/motionVariants'
import { Btn, Eyebrow, Reveal, TextLink } from './ui'

// Visa assistance reads like a ledger: one ruled line per country.
export default function VisaServices() {
  return (
    <section id="visa" className="bg-paper px-5 md:px-10 pb-24 pt-8 md:pb-40">
      <div className="mx-auto max-w-[84rem]">
        <header className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal><Eyebrow>Visa assistance</Eyebrow></Reveal>
            <Reveal as="h2" className="mt-6 font-serif text-5xl md:text-7xl leading-[0.98] text-charcoal">Visas, <em className="text-leaf">step by step</em>.</Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal as="p" className="text-sm leading-relaxed text-charcoal/65">We help you prepare and submit your application. Requirements, fees and processing times differ by embassy and can change, so our visa team confirms them with you. We do not guarantee approval.</Reveal>
            <Reveal className="mt-6"><Btn variant="dark" onClick={() => inquire('I need help with a visa application.')}>Ask the visa team</Btn></Reveal>
          </div>
        </header>
        <motion.ul variants={stagger(0.05)} {...view} className="mt-16 border-t border-charcoal/25">
          {VISAS.map((v) => (
            <motion.li key={v.country} variants={fadeUp} className="group grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-1 border-b border-line px-2 py-6 transition-colors hover:bg-mist md:grid-cols-12 md:gap-x-6">
              <span className="text-4xl md:col-span-1" role="img" aria-label={`${v.country} flag`}>{v.flag}</span>
              <div className="md:col-span-4"><h3 className="font-serif text-3xl leading-none text-charcoal transition-transform duration-500 group-hover:translate-x-2 md:text-4xl">{v.country}</h3><p className="mt-1.5 text-sm text-charcoal/60">Tourist visa</p></div>
              <p className="col-start-2 text-sm text-charcoal/75 md:col-span-4 md:col-start-auto"><span className="text-charcoal/50">Processing: </span>{v.time || 'ask our team'}</p>
              <p className="col-start-2 text-sm text-charcoal/75 md:col-span-1 md:col-start-auto">{v.price ? <>From <span className="font-medium text-leaf-deep">${v.price}</span></> : ''}</p>
              <div className="col-start-2 md:col-span-2 md:col-start-auto md:justify-self-end"><TextLink onClick={() => inquire(`I'd like to inquire about a ${v.country} tourist visa.`)}>Inquire</TextLink></div>
            </motion.li>
          ))}
        </motion.ul>
        <p className="mt-6 text-xs text-charcoal/55">Prices are starting rates per person in USD, as listed on our current site.</p>
      </div>
    </section>
  )
}

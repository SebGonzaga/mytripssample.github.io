import { motion } from 'framer-motion'
import { DOMESTIC } from '../data/packages'
import { inquire } from '../data/site'
import { fadeUp, stagger, view } from '../animations/motionVariants'
import { Btn, Heading, Section, SafeImg } from './ui'

export default function DomesticTours() {
  return (
    <Section id="domestic" className="bg-warm">
      <Heading sub="Five Philippine getaways. Prices are starting rates per person in USD, taxes included, as listed on our current site; final rates are confirmed on inquiry.">Domestic tour packages</Heading>
      <motion.ul variants={stagger(0.1)} {...view} className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-6">
        {DOMESTIC.map((d, i) => (
          <motion.li key={d.name} variants={fadeUp} className={`${i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'} ${i % 2 ? 'sm:mt-10 lg:mt-0' : ''}`}>
            <div className="zoom overflow-hidden"><SafeImg src={d.img} alt={d.name} className={`w-full object-cover ${i < 2 ? 'aspect-[16/11]' : 'aspect-[4/5]'}`} /></div>
            <div className="mt-4 flex items-baseline justify-between gap-3">
              <h3 className="font-serif text-2xl text-navy">{d.name}</h3>
              <p className="text-sm text-charcoal/70">{d.duration}</p>
            </div>
            <p className="mt-1 text-sm text-charcoal/80">From <span className="font-medium text-navy">${d.price}</span> per person</p>
            <Btn variant="line" className="mt-4" onClick={() => inquire(`I'd like details on the ${d.name} tour package.`)}>View Package</Btn>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  )
}

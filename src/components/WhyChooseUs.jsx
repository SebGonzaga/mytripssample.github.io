import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { WHY } from '../data/site'
import { fadeUp, stagger, view } from '../animations/motionVariants'
import { Heading, Section } from './ui'

export default function WhyChooseUs() {
  return (
    <Section id="why" className="bg-midnight">
      <Heading light>Why travelers choose MYTRIPS</Heading>
      <motion.ul variants={stagger(0.08)} {...view} className="mt-14 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {WHY.map(([icon, title, text]) => { const Icon = Icons[icon]; return (
          <motion.li key={title} variants={fadeUp} className="border-t border-sky/40 pt-6">
            <Icon className="text-sand" size={28} strokeWidth={1.5} />
            <h3 className="mt-5 font-serif text-2xl text-warm">{title}</h3>
            <p className="mt-2 leading-relaxed text-warm/75">{text}</p>
          </motion.li>) })}
      </motion.ul>
    </Section>
  )
}

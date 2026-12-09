import { motion } from 'framer-motion'
import { ICONS } from '../data/icons'
import { WHY } from '../data/site'
import { fadeUp, stagger, view } from '../animations/motionVariants'
import { Heading } from './ui'

// the one place the deep brand green takes over the page
export default function WhyChooseUs() {
  return (
    <section id="why" className="on-dark bg-leaf-deep px-5 md:px-10 py-24 md:py-40">
      <div className="mx-auto max-w-[84rem]">
        <Heading light eyebrow="Why MYTRIPS">Why travelers <em className="text-leaf-bright">choose</em> MYTRIPS</Heading>
        <motion.ul variants={stagger(0.08)} {...view} className="mt-20 grid gap-x-14 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map(([icon, title, text]) => { const Icon = ICONS[icon]; return (
            <motion.li key={title} variants={fadeUp} className="border-t border-white/25 pt-7">
              <Icon className="text-leaf-bright" size={26} strokeWidth={1.4} />
              <h3 className="mt-6 font-serif text-3xl text-white">{title}</h3>
              <p className="mt-3 leading-relaxed text-white/75">{text}</p>
            </motion.li>) })}
        </motion.ul>
      </div>
    </section>
  )
}

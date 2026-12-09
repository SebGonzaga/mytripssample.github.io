import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate } from 'framer-motion'
import { BIZ, img } from '../data/site'
import { Btn, Reveal, SafeImg } from './ui'

function Counter({ to }) {
  const ref = useRef(null), on = useInView(ref, { once: true }), [n, setN] = useState(0)
  useEffect(() => { if (on) { const c = animate(0, to, { duration: 1.8, onUpdate: (v) => setN(Math.round(v)) }); return () => c.stop() } }, [on, to])
  return <span ref={ref}>{n.toLocaleString()}</span>
}
export default function About() {
  return (
    <section id="about" className="px-5 md:px-10 pt-28 md:pt-36 pb-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
        <motion.div initial={{ clipPath: 'inset(0 100% 0 0)' }} whileInView={{ clipPath: 'inset(0 0% 0 0)' }} viewport={{ once: true }} transition={{ duration: 1.2, ease: [0.2, 0.7, 0.2, 1] }} className="lg:col-span-6 zoom overflow-hidden">
          <SafeImg src={img('2024/10/abt.jpg')} alt="Travelers on a MYTRIPS tour" className="aspect-[4/5] w-full object-cover" />
        </motion.div>
        <div className="lg:col-span-6 lg:pl-10">
          <Reveal><p className="text-sm text-midnight">Since {BIZ.founded}</p></Reveal>
          <Reveal as="h2" className="mt-3 font-serif text-4xl md:text-6xl leading-[1.05] text-navy">A travel agency for the Philippines and the world.</Reveal>
          <Reveal as="p" className="mt-6 leading-relaxed text-charcoal/80">MYTRIPS Travel and Tours, founded in {BIZ.founded}, is committed to delivering exceptional travel experiences. We handle both inbound and outbound travel, with personalized itineraries, competitive fares and exclusive promotions.</Reveal>
          <Reveal as="p" className="mt-4 leading-relaxed text-charcoal/80">Our team is passionate about showcasing the beauty of the Philippines while offering adventures around the world. With strong industry connections, we keep planning seamless, so your satisfaction stays our priority.</Reveal>
          <Reveal className="mt-8 flex flex-wrap items-center gap-8">
            <Btn variant="dark" onClick={() => document.getElementById('why').scrollIntoView({ behavior: 'smooth' })}>Learn More</Btn>
            <div><p className="font-serif text-4xl text-navy"><Counter to={BIZ.customers} />+</p><p className="text-sm text-charcoal/70">Customers served</p></div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

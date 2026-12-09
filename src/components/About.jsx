import { useEffect, useRef, useState } from 'react'
import { useInView, animate } from 'framer-motion'
import { BIZ, img } from '../data/site'
import { DOMESTIC } from '../data/packages'
import { Eyebrow, ImageReveal, ParallaxImg, Reveal, SafeImg, TextLink } from './ui'

function Counter({ to }) {
  const ref = useRef(null), on = useInView(ref, { once: true }), [n, setN] = useState(0)
  useEffect(() => { if (on) { const c = animate(0, to, { duration: 1.8, onUpdate: (v) => setN(Math.round(v)) }); return () => c.stop() } }, [on, to])
  return <span ref={ref}>{n.toLocaleString()}</span>
}
const inset = DOMESTIC.find((d) => d.name === 'Bohol') || DOMESTIC[0]

export default function About() {
  return (
    <section id="about" className="bg-paper px-5 md:px-10 pt-8 pb-28 md:pb-48">
      <div className="mx-auto grid max-w-[84rem] items-center gap-20 lg:grid-cols-12">
        {/* asymmetric composition: tall portrait with a smaller landscape overlapping its corner */}
        <div className="relative lg:col-span-6">
          <ImageReveal className="aspect-[4/5]"><ParallaxImg src={img('2024/10/abt.jpg')} alt="Travelers on a MYTRIPS tour" className="h-full w-full" /></ImageReveal>
          <div className="absolute -bottom-12 -right-3 hidden w-[44%] md:block lg:-right-20">
            <ImageReveal delay={0.25} className="aspect-[4/3] border-[10px] border-paper shadow-2xl shadow-black/10 zoom"><SafeImg src={inset.img} alt={inset.name} className="h-full w-full object-cover" /></ImageReveal>
          </div>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <Reveal><Eyebrow>Since {BIZ.founded}</Eyebrow></Reveal>
          <Reveal as="h2" className="mt-6 font-serif text-5xl md:text-7xl leading-[0.98] text-charcoal">A travel agency for the <em className="text-leaf">Philippines</em> and the world.</Reveal>
          <Reveal as="p" className="mt-8 leading-relaxed text-charcoal/75">MYTRIPS Travel and Tours, founded in {BIZ.founded}, is committed to delivering exceptional travel experiences. We handle both inbound and outbound travel, with personalized itineraries, competitive fares and exclusive promotions.</Reveal>
          <Reveal as="p" className="mt-4 leading-relaxed text-charcoal/75">Our team is passionate about showcasing the beauty of the Philippines while offering adventures around the world. With strong industry connections, we keep planning seamless, so your satisfaction stays our priority.</Reveal>
          <Reveal className="mt-10 flex flex-wrap items-end justify-between gap-8 border-t border-line pt-8">
            <div><p className="font-serif text-6xl leading-none text-leaf-deep"><Counter to={BIZ.customers} />+</p><p className="mt-2 text-sm text-charcoal/65">Customers served</p></div>
            <TextLink onClick={() => document.getElementById('why').scrollIntoView({ behavior: 'smooth' })}>Learn more</TextLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

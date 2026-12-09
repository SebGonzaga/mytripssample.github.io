import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { maskLine, stagger, fadeUp, ease } from '../animations/motionVariants'
import { img, inquire } from '../data/site'
import { Btn, SafeImg } from './ui'

gsap.registerPlugin(ScrollTrigger)
const lines = ['Explore, experience', 'and enjoy the world.']

export default function Hero() {
  const root = useRef(null), bg = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let ctx
    try {
      ctx = gsap.context(() => {
        gsap.to(bg.current, { yPercent: 14, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
      }, root)
    } catch (e) { console.warn('Parallax disabled', e) }
    return () => ctx && ctx.revert()
  }, [])
  return (
    <section id="home" ref={root} className="relative flex min-h-[100svh] items-end overflow-hidden bg-navy">
      <motion.div initial={{ scale: 1.18, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.8, ease }} className="absolute inset-0">
        <div ref={bg} className="absolute inset-x-0 -top-[8%] h-[116%]">
          <SafeImg loading="eager" fetchPriority="high" src={img('2024/10/pp4.jpg')} alt="Philippine island coastline" className="h-full w-full object-cover"
            onError={(e) => { if (!e.currentTarget.dataset.f) { e.currentTarget.dataset.f = 1; e.currentTarget.src = img('2024/10/pp4-650x450.jpg') } }} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/45 to-navy/25" />
      </motion.div>
      <motion.div variants={stagger(0.12, 0.5)} initial="hidden" animate="show" className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-10 pb-44 md:pb-56 pt-40">
        <h1 className="font-serif text-[2.6rem] sm:text-6xl lg:text-8xl leading-[1.02] text-warm">
          {lines.map((l) => <span key={l} className="block overflow-hidden pb-1"><motion.span variants={maskLine} className="block">{l}</motion.span></span>)}
        </h1>
        <motion.p variants={fadeUp} className="mt-6 max-w-xl text-lg text-warm/85 leading-relaxed">
          Domestic and international tours, visas, flights and hotels, planned by a travel agency serving Batangas and Ilocos Norte since 2015.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-3">
          <Btn onClick={() => document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' })}>Explore Destinations</Btn>
          <Btn variant="ghost" onClick={() => inquire('I would like to inquire about a trip.')}>Inquire Now</Btn>
        </motion.div>
      </motion.div>
      <div className="cue absolute bottom-6 left-1/2 z-10 hidden md:block -translate-x-1/2 text-xs text-warm/70" aria-hidden="true">Scroll</div>
    </section>
  )
}

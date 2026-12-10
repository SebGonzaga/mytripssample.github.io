import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { maskLine, stagger, fadeUp, ease } from '../animations/motionVariants'
import { DOMESTIC } from '../data/packages'
import { Btn, SafeImg, hqOf } from './ui'

gsap.registerPlugin(ScrollTrigger)
// headline lines (the tagline "Explore, Experience and Enjoy"), one italic word for editorial contrast
const lines = [<>Explore, experience</>, <>and <em>enjoy</em> the world.</>]
// the slideshow uses the destination photographs already in the site data, captioned with their real names
const SLIDES = DOMESTIC.map((d) => ({ src: d.img, place: d.name }))

export default function Hero({ ready = true }) {
  const root = useRef(null), bg = useRef(null)
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [loaded, setLoaded] = useState(2) // mount slides lazily so the first paint stays fast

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

  useEffect(() => { SLIDES.slice(0, 3).forEach((s) => { const m = new Image(); m.src = hqOf(s.src) }) }, [])
  useEffect(() => {
    if (reduce || !ready) return
    const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 7000)
    return () => clearInterval(t)
  }, [reduce, ready])
  useEffect(() => { setLoaded((n) => Math.max(n, i + 2)) }, [i])

  return (
    <section id="home" ref={root} className="on-dark relative flex min-h-[100svh] items-end overflow-hidden bg-charcoal text-white">
      <motion.div initial={{ scale: 1.12, opacity: 0 }} animate={ready ? { scale: 1, opacity: 1 } : {}} transition={{ duration: 1.8, ease }} className="absolute inset-0">
        <div ref={bg} className="absolute inset-x-0 -top-[8%] h-[116%]">
          {SLIDES.map((s, k) => k < loaded && (
            <div key={s.src} aria-hidden={k !== i} className="absolute inset-0 transition-opacity duration-[1600ms]" style={{ opacity: k === i ? 1 : 0, zIndex: k === i ? 2 : 1, transitionDelay: k === i ? '0ms' : '1600ms' }}>
              <SafeImg loading={k === 0 ? 'eager' : 'lazy'} fetchpriority={k === 0 ? 'high' : undefined} src={s.src} alt={`${s.place}, Philippines`} className={`h-full w-full object-cover ${k === i && !reduce ? 'kb' : ''}`} />
            </div>
          ))}
        </div>
        {/* one light gradient, only to keep the type legible */}
        <div className="absolute inset-0 z-[3] bg-gradient-to-t from-black/60 via-black/5 to-black/35" />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-[84rem] px-5 md:px-10 pb-14 md:pb-20 pt-44">
        <motion.div variants={stagger(0.12, 0.5)} initial="hidden" animate={ready ? 'show' : 'hidden'}>
          <h1 className="font-serif text-[clamp(3.25rem,10.5vw,10.5rem)] leading-[0.9] tracking-[-0.01em]">
            {lines.map((l, k) => <span key={k} className="block overflow-hidden pb-[0.08em]"><motion.span variants={maskLine} className="block">{l}</motion.span></span>)}
          </h1>
          <motion.p variants={fadeUp} className="mt-8 max-w-md text-base md:text-lg text-white/85 leading-relaxed">
            Tours, visas, flights and hotels, planned from Batangas and Ilocos Norte since 2015.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-end justify-between gap-8">
            <Btn onClick={() => document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' })}>Explore destinations</Btn>
            <div className="hidden md:flex items-center gap-4 text-xs text-white/80" aria-label={`Photograph ${i + 1} of ${SLIDES.length}: ${SLIDES[i].place}`}>
              <span className="tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              <span className="relative h-px w-14 overflow-hidden bg-white/35"><span key={i} className="prog absolute inset-0 origin-left bg-white" /></span>
              <span className="min-w-28 tracking-[0.12em] uppercase">{SLIDES[i].place}</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
      <div className="cue absolute bottom-5 left-1/2 z-10 hidden lg:block -translate-x-1/2 text-[0.65rem] uppercase tracking-[0.3em] text-white/60" aria-hidden="true">Scroll</div>
    </section>
  )
}

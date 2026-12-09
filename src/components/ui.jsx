import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { ease, fadeUp, view } from '../animations/motionVariants'

// "photo-650x450.jpg" -> "photo.jpg": WordPress keeps the full-size original beside its thumbnails
export const hqOf = (s = '') => s.replace(/-\d{2,4}x\d{2,4}(\.[a-z]+)$/i, '$1')

// Tries the full-size photo first, falls back to the listed thumbnail, then hides quietly (never a broken icon)
export function SafeImg({ src, alt = '', className = '', hq = true, style, ...r }) {
  const list = hq && hqOf(src) !== src ? [hqOf(src), src] : [src]
  const [n, setN] = useState(0)
  return (
    <img src={list[Math.min(n, list.length - 1)]} alt={alt} loading="lazy" decoding="async" onError={() => setN((v) => v + 1)}
      className={`bg-charcoal/10 ${className}`} style={n >= list.length ? { ...style, opacity: 0 } : style} {...r} />
  )
}

export const Reveal = ({ children, className = '', as = 'div', ...r }) => {
  const C = motion[as]
  return <C variants={fadeUp} {...view} className={className} {...r}>{children}</C>
}

// Photograph that opens like a curtain, with a slow settle
export function ImageReveal({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion()
  const vp = { once: true, amount: 0.15 }
  return (
    <motion.div initial={reduce ? false : { clipPath: 'inset(100% 0 0 0)' }} whileInView={{ clipPath: 'inset(0% 0 0 0)' }} viewport={vp} transition={{ duration: 1.2, ease, delay }} className={`relative overflow-hidden ${className}`}>
      <motion.div initial={reduce ? false : { scale: 1.18 }} whileInView={{ scale: 1 }} viewport={vp} transition={{ duration: 1.7, ease, delay }} className="absolute inset-0">{children}</motion.div>
    </motion.div>
  )
}

// Scroll-linked drift inside a fixed frame (subtle; off for reduced motion)
export function ParallaxImg({ src, alt, className = '', amount = 8 }) {
  const ref = useRef(null), reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : [`-${amount}%`, `${amount}%`])
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="absolute inset-x-0 -top-[12%] h-[124%]"><SafeImg src={src} alt={alt} className="h-full w-full object-cover" /></motion.div>
    </div>
  )
}

export const Btn = ({ children, variant = 'solid', className = '', ...r }) => {
  const v = {
    solid: 'bg-leaf text-white hover:bg-leaf-deep',
    light: 'bg-white text-charcoal hover:bg-leaf-bright',
    dark: 'bg-charcoal text-white hover:bg-leaf-deep',
    ghost: 'border border-white/60 text-white hover:bg-white hover:text-charcoal',
    line: 'border border-charcoal/30 text-charcoal hover:bg-charcoal hover:text-white',
  }[variant]
  return <button type="button" className={`inline-flex items-center gap-2 px-6 py-3 min-h-11 text-sm font-medium transition-colors duration-300 cursor-pointer ${v} ${className}`} {...r}>{children}<ArrowUpRight size={16} /></button>
}

// Quiet text action: the rule beneath draws out on hover
export const TextLink = ({ children, light, className = '', ...r }) => (
  <button type="button" className={`group/l inline-flex min-h-11 items-center gap-2 text-sm font-medium cursor-pointer ${light ? 'text-white' : 'text-charcoal'} ${className}`} {...r}>
    <span className="relative">{children}<span className={`absolute -bottom-1 left-0 h-px w-full origin-left scale-x-[0.35] transition-transform duration-500 group-hover/l:scale-x-100 ${light ? 'bg-white' : 'bg-leaf'}`} /></span>
    <ArrowUpRight size={15} className="transition-transform duration-300 group-hover/l:translate-x-0.5 group-hover/l:-translate-y-0.5" />
  </button>
)

export const Eyebrow = ({ children, light, className = '' }) => (
  <p className={`flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.22em] ${light ? 'text-white/75' : 'text-charcoal/60'} ${className}`}>
    <span className={`h-px w-8 ${light ? 'bg-leaf-bright' : 'bg-leaf'}`} />{children}
  </p>
)

export const Heading = ({ children, sub, light, eyebrow, className = '' }) => (
  <div className={`max-w-3xl ${className}`}>
    {eyebrow && <Reveal><Eyebrow light={light}>{eyebrow}</Eyebrow></Reveal>}
    <Reveal as="h2" className={`${eyebrow ? 'mt-6' : ''} font-serif text-5xl md:text-7xl leading-[0.98] ${light ? 'text-white' : 'text-charcoal'}`}>{children}</Reveal>
    {sub && <Reveal as="p" className={`mt-6 max-w-xl leading-relaxed ${light ? 'text-white/70' : 'text-charcoal/70'}`}>{sub}</Reveal>}
  </div>
)

export const Section = ({ id, children, className = '' }) => (
  <section id={id} className={`px-5 md:px-10 py-24 md:py-40 ${className}`}><div className="mx-auto max-w-[84rem]">{children}</div></section>
)

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { fadeUp, view } from '../animations/motionVariants'

// Image with a quiet fallback so a missing remote file never shows a broken icon
export const SafeImg = ({ src, alt = '', className = '', ...r }) => (
  <img src={src} alt={alt} loading="lazy" onError={(e) => { e.currentTarget.style.opacity = '0' }} className={`bg-gradient-to-br from-midnight to-navy ${className}`} {...r} />
)
export const Reveal = ({ children, className = '', as = 'div', ...r }) => {
  const C = motion[as]
  return <C variants={fadeUp} {...view} className={className} {...r}>{children}</C>
}
export const Btn = ({ children, variant = 'solid', className = '', ...r }) => {
  const v = { solid: 'bg-sand text-navy hover:bg-white', dark: 'bg-navy text-warm hover:bg-midnight', ghost: 'border border-white/50 text-white hover:bg-white/10', line: 'border border-navy/30 text-navy hover:bg-navy hover:text-warm' }[variant]
  return <button type="button" className={`inline-flex items-center gap-2 px-6 py-3 min-h-11 text-sm font-medium transition-colors duration-300 cursor-pointer ${v} ${className}`} {...r}>{children}<ArrowUpRight size={16} /></button>
}
export const Heading = ({ children, sub, light, className = '' }) => (
  <div className={`max-w-2xl ${className}`}>
    <h2 className={`font-serif text-4xl md:text-5xl leading-[1.1] ${light ? 'text-warm' : 'text-navy'}`}>{children}</h2>
    {sub && <p className={`mt-5 leading-relaxed ${light ? 'text-warm/75' : 'text-charcoal/75'}`}>{sub}</p>}
  </div>
)
export const Section = ({ id, children, className = '' }) => (
  <section id={id} className={`px-5 md:px-10 py-20 md:py-28 ${className}`}><div className="mx-auto max-w-7xl">{children}</div></section>
)

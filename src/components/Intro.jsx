import { useEffect, useRef, useState } from 'react'
import { animate, motion } from 'framer-motion'
import { BIZ } from '../data/site'

// lucide "plane" outline, 24x24, nose pointing up-right
const PLANE = 'M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z'
const clamp = (v) => Math.max(0, Math.min(1, v))

// A plane swoops across the screen, leaving a trail that unveils the logo, then the curtain lifts.
export default function Intro({ onLift, onDone }) {
  const [size] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }))
  const [lift, setLift] = useState(false)
  const route = useRef(null), trail = useRef(null), plane = useRef(null), logo = useRef(null)
  const stop = useRef(null)
  const { w, h } = size
  // dips low on the left, climbs through the centre of the logo, exits top-right
  const d = `M${-60} ${h * 0.8} Q${w * 0.25} ${h * 0.95} ${w * 0.5} ${h * 0.5} T${w + 80} ${h * 0.1}`

  const finish = () => { if (lift) return; setLift(true); onLift() }

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const len = route.current.getTotalLength()
    trail.current.style.strokeDasharray = len
    trail.current.style.strokeDashoffset = len
    const box = logo.current.getBoundingClientRect()
    let timer
    const c = animate(0, 1, {
      duration: 2.1, delay: 0.35, ease: [0.45, 0.05, 0.25, 1],
      onUpdate: (p) => {
        const at = len * p, pt = route.current.getPointAtLength(at), nx = route.current.getPointAtLength(Math.min(len, at + 2))
        const ang = (Math.atan2(nx.y - pt.y, nx.x - pt.x) * 180) / Math.PI
        plane.current.setAttribute('transform', `translate(${pt.x} ${pt.y}) rotate(${ang + 45}) scale(2.1) translate(-12 -12)`)
        trail.current.style.strokeDashoffset = len - at
        logo.current.style.clipPath = `inset(-10% ${(1 - clamp((pt.x - box.left + 10) / box.width)) * 100}% -10% 0)`
      },
      onComplete: () => { timer = setTimeout(finish, 900) },
    })
    stop.current = () => { c.stop(); clearTimeout(timer) }
    return () => { c.stop(); clearTimeout(timer); document.body.style.overflow = '' }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <motion.div className="fixed inset-0 z-[100] overflow-hidden bg-paper text-charcoal" initial={{ y: 0 }} animate={{ y: lift ? '-100%' : 0 }}
      transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }} onAnimationComplete={() => lift && onDone()} onClick={() => { stop.current?.(); finish() }} role="presentation">
      <svg className="absolute inset-0" width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
        <path ref={route} d={d} fill="none" stroke="rgba(38,41,43,.28)" strokeWidth="1.5" strokeDasharray="2 11" strokeLinecap="round" />
        <path ref={trail} d={d} fill="none" stroke="var(--color-leaf)" strokeWidth="2.5" strokeLinecap="round" />
        <g ref={plane} transform={`translate(-100 ${h})`}><path d={PLANE} fill="var(--color-charcoal)" stroke="var(--color-charcoal)" strokeWidth="0.6" strokeLinejoin="round" /></g>
      </svg>
      <div className="absolute inset-0 grid place-content-center justify-items-center gap-6 px-6 text-center">
        <img ref={logo} src={BIZ.logo} alt="MYTRIPS Travel and Tours" width="240" height="240" className="h-44 w-44 md:h-60 md:w-60" style={{ clipPath: 'inset(-10% 100% -10% 0)' }} />
      </div>
      <button type="button" onClick={(e) => { e.stopPropagation(); stop.current?.(); finish() }} className="absolute bottom-6 right-6 min-h-11 px-3 text-xs uppercase tracking-[0.2em] text-charcoal/50 transition-colors hover:text-charcoal cursor-pointer">Skip</button>
    </motion.div>
  )
}

import { useState } from 'react'
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Intro from './components/Intro'
import Home from './pages/Home'

export default function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const skip = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [ready, setReady] = useState(skip)   // hero entrance starts as the curtain lifts
  const [intro, setIntro] = useState(!skip)
  return (
    <MotionConfig reducedMotion="user">
      {intro && <Intro onLift={() => setReady(true)} onDone={() => { setIntro(false); document.body.style.overflow = '' }} />}
      <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-leaf-bright" aria-hidden="true" />
      <Navbar /><main><Home ready={ready} /></main><Footer />
    </MotionConfig>
  )
}

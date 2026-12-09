import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import { BIZ, NAV, inquire } from '../data/site'
import { Btn } from './ui'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mega, setMega] = useState(null)
  const [drawer, setDrawer] = useState(false)
  const [acc, setAcc] = useState(null)
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => { document.body.style.overflow = drawer ? 'hidden' : '' }, [drawer])
  const pick = (g, i) => { setMega(null); setDrawer(false); inquire(`I'd like to ask about the ${i} (${g}) tour.`) }
  const solid = scrolled || mega || drawer
  return (
    <header onMouseLeave={() => setMega(null)} className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid ? 'bg-navy/95 backdrop-blur-md shadow-lg shadow-black/10' : 'bg-transparent'}`}>
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-10" aria-label="Main">
        <a href="#home" className="flex items-center gap-3 text-warm">
          <img src={BIZ.logo} alt="MYTRIPS Travel and Tours" className="h-11 w-auto" />
        </a>
        <ul className="hidden lg:flex items-center gap-8 text-sm text-warm/90">
          {NAV.map((n) => n.groups ? (
            <li key={n.label} onMouseEnter={() => setMega(n.label)}>
              <button type="button" aria-expanded={mega === n.label} onClick={() => setMega(mega === n.label ? null : n.label)} onFocus={() => setMega(n.label)} className="flex items-center gap-1 py-2 hover:text-sand transition-colors cursor-pointer">
                {n.label}<ChevronDown size={14} className={`transition-transform ${mega === n.label ? 'rotate-180' : ''}`} />
              </button>
            </li>
          ) : <li key={n.label} onMouseEnter={() => setMega(null)}><a href={n.href} className="py-2 hover:text-sand transition-colors">{n.label}</a></li>)}
        </ul>
        <div className="flex items-center gap-3">
          <Btn className="hidden sm:inline-flex" onClick={() => inquire('I would like to inquire about a trip.')}>Book / Inquire</Btn>
          <button type="button" aria-label={drawer ? 'Close menu' : 'Open menu'} className="lg:hidden p-2 text-warm cursor-pointer" onClick={() => setDrawer(!drawer)}>{drawer ? <X /> : <Menu />}</button>
        </div>
      </nav>

      <AnimatePresence>
        {mega && (
          <motion.div key="mega" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}
            className="hidden lg:block border-t border-white/10 bg-navy">
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-12 px-10 py-10">
              {NAV.find((n) => n.label === mega).groups.map((g) => (
                <div key={g.title}>
                  <p className="font-serif text-xl text-sand mb-4">{g.title}</p>
                  <ul className="grid grid-cols-3 gap-x-6 gap-y-2 text-sm text-warm/85">
                    {g.items.map((i) => <li key={i}><button type="button" onClick={() => pick(g.title, i)} className="text-left py-1 hover:text-white hover:translate-x-1 transition cursor-pointer">{i}</button></li>)}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        )}
        {drawer && (
          <motion.div key="drawer" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }} transition={{ duration: 0.3 }}
            className="lg:hidden fixed inset-x-0 top-20 bottom-0 overflow-y-auto bg-navy px-5 pb-10">
            <ul className="divide-y divide-white/10 text-warm">
              {NAV.map((n) => n.groups ? (
                <li key={n.label}>
                  <button type="button" onClick={() => setAcc(acc === n.label ? null : n.label)} className="flex w-full items-center justify-between py-4 text-lg font-serif cursor-pointer">{n.label}<ChevronDown className={acc === n.label ? 'rotate-180' : ''} /></button>
                  {acc === n.label && n.groups.map((g) => (
                    <div key={g.title} className="pb-4"><p className="text-sand text-sm mb-2">{g.title}</p>
                      <div className="flex flex-wrap gap-2">{g.items.map((i) => <button key={i} type="button" onClick={() => pick(g.title, i)} className="rounded-full border border-white/20 px-3 py-2 text-sm cursor-pointer">{i}</button>)}</div></div>
                  ))}
                </li>
              ) : <li key={n.label}><a href={n.href} onClick={() => setDrawer(false)} className="block py-4 text-lg font-serif">{n.label}</a></li>)}
            </ul>
            <Btn className="mt-6 w-full justify-center" onClick={() => inquire('I would like to inquire about a trip.')}>Book / Inquire</Btn>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

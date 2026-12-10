import { Mail, MapPin, Phone } from 'lucide-react'
import { BIZ, NAV, SERVICES, inquire } from '../data/site'
import { Btn, Reveal } from './ui'

const col = 'mb-5 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-leaf-bright'
export default function Footer() {
  return (
    <footer id="contact" className="on-dark bg-charcoal px-5 md:px-10 pt-24 pb-8 text-white/70">
      <div className="mx-auto max-w-[84rem]">
        <div className="flex flex-wrap items-end justify-between gap-10 border-b border-white/15 pb-16">
          <Reveal as="p" className="max-w-4xl font-serif text-5xl leading-[0.95] text-white md:text-8xl">Tell us where you want to <em className="text-leaf-bright">go</em>.</Reveal>
          <Btn onClick={() => inquire('I would like to inquire about a trip.')}>Inquire Now</Btn>
        </div>
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <img src={BIZ.logo} alt="MYTRIPS Travel and Tours" width="96" height="96" className="h-24 w-24 rounded-full" />
            <p className="mt-5 text-sm leading-relaxed">Founded in {BIZ.founded}. Explore, Experience and Enjoy.</p>
          </div>
          <div><p className={col}>Quick links</p><ul className="space-y-2 text-sm">{NAV.filter((n) => n.href).map((n) => <li key={n.label}><a className="transition-colors hover:text-white" href={n.href}>{n.label}</a></li>)}<li><a className="transition-colors hover:text-white" href="#destinations">Destinations</a></li></ul></div>
          <div><p className={col}>Tours &amp; services</p><ul className="space-y-2 text-sm"><li><a className="transition-colors hover:text-white" href="#domestic">Domestic tours</a></li><li><a className="transition-colors hover:text-white" href="#international">International tours</a></li><li><a className="transition-colors hover:text-white" href="#group-departures">Group departures</a></li>{SERVICES.slice(2, 5).map(([n]) => <li key={n}><a className="transition-colors hover:text-white" href="#services">{n}</a></li>)}</ul></div>
          <div><p className={col}>Contact</p>
            <ul className="space-y-2 text-sm">
              {BIZ.phones.map((p) => <li key={p} className="flex gap-2"><Phone size={14} className="mt-1 shrink-0 text-leaf-bright" /><a className="transition-colors hover:text-white" href={`tel:${p.replace(/\s/g, '')}`}>{p}</a></li>)}
              {BIZ.emails.map((m) => <li key={m} className="flex gap-2"><Mail size={14} className="mt-1 shrink-0 text-leaf-bright" /><a className="break-all transition-colors hover:text-white" href={`mailto:${m}`}>{m}</a></li>)}
            </ul></div>
          <div><p className={col}>Branches</p>
            <ul className="space-y-4 text-sm">{BIZ.branches.map((b) => <li key={b.name} className="flex gap-2"><MapPin size={14} className="mt-1 shrink-0 text-leaf-bright" /><span><span className="block text-white">{b.name}</span>{b.address}</span></li>)}</ul></div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">{BIZ.social.map(([n, h]) => <li key={n}><a className="transition-colors hover:text-white" href={h} target="_blank" rel="noopener noreferrer">{n}</a></li>)}</ul>
          <p>© {new Date().getFullYear()} MYTRIPS Travel and Tours</p>
        </div>
      </div>
    </footer>
  )
}

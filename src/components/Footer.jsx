import { Mail, MapPin, Phone } from 'lucide-react'
import { BIZ, NAV, SERVICES, inquire } from '../data/site'
import { Btn } from './ui'

const col = 'font-serif text-xl text-sand mb-4'
export default function Footer() {
  return (
    <footer id="contact" className="bg-navy px-5 md:px-10 pt-20 pb-8 text-warm/80">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-white/15 pb-12">
          <p className="max-w-xl font-serif text-3xl md:text-4xl text-warm">Tell us where you want to go.</p>
          <Btn onClick={() => inquire('I would like to inquire about a trip.')}>Inquire Now</Btn>
        </div>
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <img src={BIZ.logo} alt="MYTRIPS Travel and Tours" className="h-16 w-auto" />
            <p className="mt-4 text-sm leading-relaxed">Founded in {BIZ.founded}. Explore, Experience and Enjoy.</p>
          </div>
          <div><p className={col}>Quick links</p><ul className="space-y-2 text-sm">{NAV.filter((n) => n.href).map((n) => <li key={n.label}><a className="hover:text-white" href={n.href}>{n.label}</a></li>)}<li><a className="hover:text-white" href="#destinations">Destinations</a></li></ul></div>
          <div><p className={col}>Tours & services</p><ul className="space-y-2 text-sm"><li><a className="hover:text-white" href="#domestic">Domestic tours</a></li><li><a className="hover:text-white" href="#international">International tours</a></li>{SERVICES.slice(2, 5).map(([n]) => <li key={n}><a className="hover:text-white" href="#services">{n}</a></li>)}</ul></div>
          <div><p className={col}>Contact</p>
            <ul className="space-y-2 text-sm">
              {BIZ.phones.map((p) => <li key={p} className="flex gap-2"><Phone size={14} className="mt-1 shrink-0" /><a className="hover:text-white" href={`tel:${p.replace(/\s/g, '')}`}>{p}</a></li>)}
              {BIZ.emails.map((m) => <li key={m} className="flex gap-2"><Mail size={14} className="mt-1 shrink-0" /><a className="break-all hover:text-white" href={`mailto:${m}`}>{m}</a></li>)}
            </ul></div>
          <div><p className={col}>Branches</p>
            <ul className="space-y-4 text-sm">{BIZ.branches.map((b) => <li key={b.name} className="flex gap-2"><MapPin size={14} className="mt-1 shrink-0" /><span><span className="block text-warm">{b.name}</span>{b.address}</span></li>)}</ul></div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">{BIZ.social.map(([n, h]) => <li key={n}><a className="hover:text-white" href={h} target="_blank" rel="noopener noreferrer">{n}</a></li>)}</ul>
          <p>© {new Date().getFullYear()} MYTRIPS Travel and Tours</p>
        </div>
      </div>
    </footer>
  )
}

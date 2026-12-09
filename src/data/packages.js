import { img } from './site'
const p = (f) => img(`2024/10/${f}`)
// prices are the "starting from" USD figures shown on the current website (taxes incl., per person)
export const DOMESTIC = [
  { name: 'Puerto Princesa', duration: '2 Nights / 3 Days', price: 430, img: p('pp4-650x450.jpg') },
  { name: 'Iloilo and Guimaras', duration: '2 Nights / 3 Days', price: 320, img: p('iloilo2-650x450.jpg') },
  { name: 'Baguio', duration: '2 Nights / 3 Days', price: 780, img: p('baguio1-650x450.jpg') },
  { name: 'Ilocos', duration: '2 Nights / 3 Days', price: 859, img: p('ilocos4-650x450.jpg') },
  { name: 'Bohol', duration: '2 Nights / 3 Days', price: 350, img: p('bohol1-650x450.jpg') },
]
export const INTERNATIONAL = [
  { name: 'Japan', title: 'Tokyo Japan Tour Package', duration: '4 Nights / 5 Days', price: 1079, img: p('t2-4-650x450.jpg') },
  { name: 'Korea', title: 'Korea Tour Package', duration: '4 Nights / 5 Days', price: 978, img: p('t5-7-650x450.jpg') },
  { name: 'Vietnam', title: 'Vietnam Group Tour Package', duration: '3 Nights / 4 Days', price: 850, img: p('t3-6-650x450.jpg') },
  { name: 'Thailand', title: 'Thailand Tour Package', duration: '3 Nights / 4 Days', price: 738, img: p('t4-650x450.jpg') },
  { name: 'Singapore', title: 'Singapore Tour Package', duration: '2 Nights / 3 Days', price: 299, img: p('t1-2-650x450.jpg') },
  { name: 'Hong Kong', title: 'Hong Kong Tour Package', duration: '2 Nights / 3 Days', price: 236, img: p('t2-5-650x450.jpg') },
]
const d = (f) => img(`2024/11/${f}`)
export const DESTINATIONS = [
  { name: 'India', tours: 1, region: 'Asia', img: d('india1.jpg') }, { name: 'Spain', tours: 1, region: 'Europe', img: d('spain1.jpg') },
  { name: 'Holy Land', tours: 1, region: 'Middle East', img: d('hl2.jpg') }, { name: 'Europe', tours: 2, region: 'Europe', img: d('eur4.jpg') },
  { name: 'Australia', tours: 1, region: 'Oceania', img: d('aus1.jpg') },
  { name: 'Vietnam', tours: 4, region: 'Asia', img: p('t3-6-650x450.jpg') }, { name: 'Korea', tours: 4, region: 'Asia', img: p('t5-7-650x450.jpg') },
  { name: 'Japan', tours: 4, region: 'Asia', img: p('t2-4-650x450.jpg') },
]
export const REGIONS = ['All', 'Asia', 'Europe', 'Middle East', 'Oceania']
export const TOUR_TYPES = ['Adventure Tours', 'Cultural Tours', 'Group Tour', 'Historical Tours', 'Honeymoon Tour', 'Luxury Tour', 'Wildlife & Safari']
export const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']
export const DURATIONS = ['1 Day Tour', '1 Night / 2 Days', '2 Nights / 3 Days', '3 Nights / 4 Days', '4 Nights / 5 Days', '5 Nights / 6 Days', '6+ Nights']
export const TOUR_COUNTRIES = ['Philippines','Japan','Korea','Hong Kong','Taiwan','Singapore','Thailand','Vietnam','Indonesia','China','India','Australia','Europe','Spain','Holy Land','South Africa']

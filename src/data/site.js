// Drop your official files into src/assets as logo.png (or .svg/.webp) and favicon.png; they are embedded in the build.
const find = (m) => Object.values(m)[0]
export const LOCAL_LOGO = find(import.meta.glob('../assets/logo.{png,svg,webp,jpg,jpeg}', { eager: true, query: '?url', import: 'default' }))
export const LOCAL_FAVICON = find(import.meta.glob('../assets/favicon.{png,svg,webp,ico,jpg,jpeg}', { eager: true, query: '?url', import: 'default' }))
const U = 'https://mytripstravelandtours.com/wp-content/uploads/'
export const img = (p) => U + p
export const BIZ = {
  name: 'MYTRIPS Travel and Tours', founded: 2015, customers: 18000, // customers figure as shown on the current website
  logo: LOCAL_LOGO || U + '2024/09/cropped-mttt-logo.png',
  phones: ['0999 995 4234', '0945 263 5596', '0947 492 0391'],
  emails: ['info@mytripstravelandtours.com', 'bookings@mytripstravelandtours.com', 'visa@mytripstravelandtours.com'],
  // TODO: confirm this number is registered on WhatsApp (international format, no +)
  whatsapp: '639999954234',
  branches: [
    { name: 'Batangas Branch', address: '2nd Floor The Lifestyle Strip, National Highway, San Antonio, Santo Tomas, Batangas 4234 (beside Southbox, upper floor of China Savings Bank)' },
    { name: 'Laoag Branch', address: 'Brgy 12, 15 General Luna Avenue along Bacarra Rd, Laoag City, Ilocos Norte' },
  ],
  social: [
    ['Facebook', 'https://www.facebook.com/mytripstravelandtroursph'], ['Instagram', 'https://www.instagram.com/travelwithmeetz/'],
    ['YouTube', 'https://www.youtube.com/channel/UCbKnOrd-qKfUw8gD0AgP_Hg'], ['LinkedIn', 'https://www.linkedin.com/in/mytrips-travel-and-tours-b2157b296/'],
    ['TikTok', 'http://tiktok.com/@mytripstravelandtours'],
  ],
}
export const waLink = (t) => `https://wa.me/${BIZ.whatsapp}?text=${encodeURIComponent(t)}`
export const inquire = (t) => window.open(waLink(`Hello MYTRIPS! ${t}`), '_blank', 'noopener')

export const NAV = [
  { label: 'Home', href: '#home' }, { label: 'About Us', href: '#about' },
  { label: 'Tour Services', groups: [
    { title: 'Domestic Tours', items: ['Baguio', 'Bohol', 'Boracay', 'Calatagan Batangas', 'Cebu', 'Coron', 'El Nido', 'Ilocos', 'Iloilo and Guimaras', 'Manila', 'Okada', 'Puerto Princesa', 'Siargao'] },
    { title: 'International Tours', items: ['China', 'Hong Kong', 'Indonesia', 'Japan', 'Korea', 'Malaysia', 'Singapore', 'Taiwan', 'Thailand', 'Turkey', 'Vietnam'] } ] },
  { label: 'Group Departures', groups: [
    { title: 'International', items: ['Australia', 'Bali, Indonesia', 'China', 'Europe', 'Hokkaido, Japan', 'Holy Land', 'Hong Kong', 'India', 'Korea', 'Seoul and Busan', 'Singapore and Kuala Lumpur', 'South Africa', 'Spain and Portugal', 'Taiwan', 'Thailand', 'Vietnam'] },
    { title: 'Local', items: ['Banaue Rice Terraces', 'Boracay', 'Bicol', 'Coron', 'Davao', 'El Nido', 'Intramuros', 'Sagada', 'Tagaytay with Taal Volcano'] } ] },
  { label: 'Visa Assistance', href: '#visa' },
  { label: 'Media', href: '#reviews' }, { label: 'Contact Us', href: '#contact' },
]

export const SERVICES = [
  ['Flight Booking', 'Plane', 'Airline ticketing and reservations.'], ['Tour Packages', 'Map', 'Domestic and international packages, private or group.'],
  ['Hotel Booking', 'Hotel', 'Accommodation arranged for leisure and business trips.'], ['Visa Assistance', 'Stamp', 'Help preparing your visa application.'],
  ['Passport Assistance', 'BookOpen', 'Guidance with your passport application.'], ['Team Building', 'Users', 'Team building and company outings.'],
  ['Van and Bus Rental', 'Bus', 'Group transportation for trips and events.'], ['Golf Tours', 'Flag', 'Golf tour arrangements.'],
  ['Customized Packages', 'Sparkles', 'Itineraries built around your plans.'],
]
export const WHY = [
  ['Globe', 'Worldwide Coverage', 'Explore global destinations with our extensive network and travel expertise.'],
  ['BadgeDollarSign', 'Competitive Pricing', 'Get the best travel deals with our affordable and transparent rates.'],
  ['Zap', 'Fast Booking', 'Enjoy a quick and seamless booking process for all services.'],
  ['Compass', 'Guided Tours', 'Experience destinations with professional guides for an enriching journey.'],
  ['Headphones', 'Customer Support', 'Our dedicated team is available to assist your needs.'],
  ['SlidersHorizontal', 'Flexible Arrangements', 'Customize your trips with flexible itineraries to suit your preferences.'],
]
// processing/price only where shown on the current website; null = ask the visa team
export const VISAS = [
  { country: 'Japan', flag: '🇯🇵', time: '15–30 working days', price: 70 }, { country: 'South Korea', flag: '🇰🇷' },
  { country: 'Italy', flag: '🇮🇹', time: '15–30 working days', price: 256 }, { country: 'Schengen', flag: '🇪🇺', time: '15–30 working days', price: 356 },
  { country: 'Australia', flag: '🇦🇺' }, { country: 'United States', flag: '🇺🇸' }, { country: 'Canada', flag: '🇨🇦' },
  { country: 'China', flag: '🇨🇳' }, { country: 'UAE', flag: '🇦🇪' }, { country: 'New Zealand', flag: '🇳🇿' },
]

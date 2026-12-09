export const ease = [0.2, 0.7, 0.2, 1]
export const fadeUp = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } }
export const stagger = (s = 0.08, d = 0) => ({ hidden: {}, show: { transition: { staggerChildren: s, delayChildren: d } } })
export const maskLine = { hidden: { y: '110%' }, show: { y: 0, transition: { duration: 0.9, ease } } }
export const view = { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-80px' } }

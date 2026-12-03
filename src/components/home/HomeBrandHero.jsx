import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { LuArrowUpRight, LuChartNoAxesCombined, LuCodeXml, LuLayers3, LuStar } from 'react-icons/lu'
import { siteLogo } from '../../app/siteAssets.js'
import SectionReveal from './SectionReveal.jsx'

const clients = [
  { name: 'TechVision', mark: 'T' },
  { name: 'DreamStore', mark: 'D' },
  { name: 'NextGen', mark: 'N' },
  { name: 'GlobalBiz', mark: 'G' },
  { name: 'InnovateHub', mark: 'I' },
]
const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/who-we-are' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Team', href: '/team' },
]

const detailVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] } }),
}

const specialties = [
  { Icon: LuCodeXml, label: 'Thoughtful engineering' },
  { Icon: LuLayers3, label: 'Distinctive design' },
  { Icon: LuChartNoAxesCombined, label: 'Built to grow' },
]

const portraits = ['placeholder-suit.jpg', 'placeholder-portrait.webp', 'placeholder-suit.jpg', 'placeholder-portrait.webp']
  .map((image) => `${import.meta.env.BASE_URL}images/team/${image}`)

function BrandNav({ reduceMotion }) {
  return (
    <motion.nav initial={reduceMotion ? false : { opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }} aria-label="Brand hero navigation" className="mx-auto flex max-w-6xl items-center justify-between gap-4">
      <Link to="/" aria-label="WebOptics home" className="shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">
        <img src={siteLogo} alt="WebOptics" className="h-auto w-36 drop-shadow-sm sm:w-40" />
      </Link>
      <ul className="hidden items-center gap-1 rounded-full border border-blue-100/90 bg-white/80 p-1.5 text-base font-medium text-[#526586] shadow-md shadow-blue-900/5 backdrop-blur-sm md:flex">
        {navItems.map(({ label, href }, index) => (
          <motion.li key={label} initial={reduceMotion ? false : { opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.07, duration: 0.4 }}>
            {index === 0 ? (
              <Link to="/" className="group relative block rounded-full bg-white px-5 py-2.5 font-semibold text-[#102764] shadow-sm">{label}<span className="absolute inset-x-5 bottom-1.5 h-0.5 origin-left scale-x-0 rounded-full bg-blue-600 transition-transform duration-300 group-hover:scale-x-100" /></Link>
            ) : (
              <Link to={href} className="group relative block rounded-full px-5 py-2.5 transition-colors hover:bg-white hover:text-blue-700 motion-reduce:transition-none">{label}<span className="absolute inset-x-5 bottom-1.5 h-0.5 origin-left scale-x-0 rounded-full bg-blue-600 transition-transform duration-300 group-hover:scale-x-100" /></Link>
            )}
          </motion.li>
        ))}
      </ul>
      <Link to="/contact" className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[#102764] py-1 pr-1 pl-4 text-xs font-semibold text-white shadow-md shadow-blue-950/10 transition hover:-translate-y-0.5 hover:bg-blue-700 sm:text-sm motion-reduce:transition-none">
        Let’s talk
        <span className="grid size-9 place-items-center rounded-full bg-white text-blue-700 transition-transform group-hover:rotate-45 motion-reduce:transition-none"><LuArrowUpRight aria-hidden="true" className="size-4" /></span>
      </Link>
    </motion.nav>
  )
}

export default function HomeBrandHero() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="brand-showcase" aria-labelledby="brand-hero-heading" className="relative isolate overflow-hidden bg-[#f4f7ff] bg-cover bg-center px-5 py-8 text-[#102764] sm:px-8 sm:py-10 lg:px-[4.25%]" style={{ backgroundImage: `url("${import.meta.env.BASE_URL}images/home/heroImg.png")` }}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-white/35" />
      <BrandNav reduceMotion={reduceMotion} />

      <div className="mx-auto max-w-6xl pt-20 pb-6 text-center sm:pt-24 sm:pb-10 lg:pt-28">
        <SectionReveal as="div" amount={0.2} className="mx-auto max-w-5xl">
          <motion.h2
            id="brand-hero-heading"
            initial={reduceMotion ? false : { opacity: 0, y: 30, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, y: 0, clipPath: 'inset(-8% 0 -8% 0)' }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 text-4xl leading-[1.12] font-semibold tracking-[-.055em] sm:text-6xl lg:text-7xl"
          >
            Digital craft for ambitious <span className="text-blue-600">teams</span>
          </motion.h2>

          <motion.p custom={0.55} variants={detailVariants} initial={reduceMotion ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[#526586] sm:text-lg">
            We design websites, applications, and custom software around the way your business works—and where you want it to go.
          </motion.p>

          <motion.div custom={0.72} variants={detailVariants} initial={reduceMotion ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="mt-8 flex flex-wrap items-center justify-center gap-5 sm:gap-7">
            <Link to="/contact" className="group inline-flex min-h-12 items-center gap-4 rounded-full bg-[#102764] py-1 pr-1 pl-5 text-sm font-semibold text-white shadow-lg shadow-blue-950/15 transition hover:-translate-y-0.5 hover:bg-blue-700 sm:pl-6 motion-reduce:transition-none">
              Let’s talk
              <span className="grid size-10 place-items-center rounded-full bg-white text-blue-700 transition-transform group-hover:rotate-45 motion-reduce:transition-none"><LuArrowUpRight aria-hidden="true" className="size-5" /></span>
            </Link>
            <div className="flex items-center gap-3 text-left">
              <div className="flex -space-x-2" aria-label="WebOptics team">
                {portraits.map((portrait, index) => (
                  <img key={`${portrait}-${index}`} src={portrait} alt="" className="size-9 rounded-full border-2 border-[#f4f7ff] bg-blue-100 object-cover object-top shadow-sm" />
                ))}
              </div>
              <div>
                <div className="flex gap-0.5 text-amber-500" aria-label="Rated five out of five">
                  {Array.from({ length: 5 }, (_, index) => <LuStar key={index} aria-hidden="true" className="size-3.5 fill-current" />)}
                </div>
                <p className="mt-0.5 text-xs text-[#526586]">A team invested in your success</p>
              </div>
            </div>
          </motion.div>
        </SectionReveal>

        <motion.ul initial={reduceMotion ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } }} className="mx-auto mt-10 grid max-w-4xl gap-3 sm:mt-12 sm:grid-cols-3">
          {specialties.map(({ Icon, label }) => (
            <motion.li key={label} variants={detailVariants} custom={0} className="group flex items-center justify-center gap-3 rounded-2xl border border-white bg-white/65 px-4 py-4 text-sm font-medium text-[#526586] shadow-sm shadow-blue-900/5 transition hover:-translate-y-1 hover:border-blue-200 hover:bg-white motion-reduce:transition-none">
              <Icon aria-hidden="true" className="size-5 text-blue-600 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none" />
              {label}
            </motion.li>
          ))}
        </motion.ul>

        <SectionReveal as="div" amount={0.15} className="mx-auto mt-12 max-w-5xl">
          <div className="mb-5 flex items-center justify-center gap-4 text-xs font-medium text-[#71809c] sm:text-sm">
            <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-transparent to-blue-200" />
            Trusted by teams building what’s next
            <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-l from-transparent to-blue-200" />
          </div>
          <div className="overflow-hidden rounded-full border border-white/80 bg-white/60 py-4 shadow-sm shadow-blue-900/5">
            <motion.div
              animate={reduceMotion ? { x: 0 } : { x: ['0%', '-50%'] }}
              transition={reduceMotion ? undefined : { duration: 28, repeat: Infinity, ease: 'linear' }}
              className="flex w-max items-center gap-10 px-8 sm:gap-16"
            >
              {[...clients, ...clients].map(({ name, mark }, index) => (
                <span key={`${name}-${index}`} className="flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#687a9c] sm:text-base">
                  <span aria-hidden="true" className="grid size-8 place-items-center rounded-lg bg-white text-sm font-bold text-blue-600 shadow-sm ring-1 ring-blue-100">{mark}</span>{name}
                </span>
              ))}
            </motion.div>
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}

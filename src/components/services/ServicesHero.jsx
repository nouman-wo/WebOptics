import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { LuArrowUpRight, LuSparkles } from 'react-icons/lu'
import SectionReveal from '../home/SectionReveal.jsx'

export default function ServicesHero() {
  const reduceMotion = useReducedMotion()

  return (
    <section aria-labelledby="services-page-heading" className="relative isolate overflow-hidden bg-[#eef3fc] px-5 py-14 text-[#102764] sm:px-8 sm:py-20 lg:px-[4.25%]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_82%_42%,rgba(96,165,250,0.2),transparent_38%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[.9fr_1.1fr]">
        <SectionReveal as="div" amount={0.2} className="max-w-xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-blue-100/80 px-4 py-2 text-sm font-semibold text-blue-700"><LuSparkles aria-hidden="true" /> Our Services</p>
          <motion.h1 id="services-page-heading" initial={reduceMotion ? false : { opacity: 0, y: 28, clipPath: 'inset(0 0 100% 0)' }} whileInView={{ opacity: 1, y: 0, clipPath: 'inset(-10% 0 -10% 0)' }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="type-section mt-5 text-5xl sm:text-6xl">
            What We <span className="text-blue-600">Offer</span>
          </motion.h1>
          <p className="mt-5 max-w-[46ch] text-base leading-7 text-[#465b84] sm:text-lg">We provide end-to-end digital solutions to help your business grow, innovate, and succeed.</p>
          <Link to="/contact" className="action-motion type-action mt-7 inline-flex min-h-12 items-center gap-3 primary-button px-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">Start a project <LuArrowUpRight aria-hidden="true" className="size-4" /></Link>
        </SectionReveal>
        <SectionReveal amount={0.2} custom={{ x: 28, y: 0 }} className="mx-auto w-full max-w-2xl">
          <img src={`${import.meta.env.BASE_URL}images/services/servicesRocket.png`} alt="Rocket launching beside digital product illustrations" className="h-auto w-full drop-shadow-xl" fetchPriority="high" />
        </SectionReveal>
      </div>
    </section>
  )
}

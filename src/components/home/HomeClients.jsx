import { useState } from 'react'
import { motion } from 'framer-motion'
import { LuChevronLeft, LuChevronRight, LuGlobe, LuHeart, LuHexagon, LuLayers, LuShoppingBag, LuWorkflow } from 'react-icons/lu'
import { ImpactStatItems } from './HomeImpact.jsx'
import SectionCornerCircles from './SectionCornerCircles.jsx'
import SectionReveal from './SectionReveal.jsx'
import { eyebrowReveal, headerContainer, headingReveal, sectionReveal as reveal, subheadingReveal } from './sectionReveal.js'

const clients = [
  { name: 'TechVision', Icon: LuWorkflow },
  { name: 'DreamStore', Icon: LuShoppingBag },
  { name: 'NextGen', Icon: LuLayers },
  { name: 'GlobalBiz', Icon: LuGlobe },
  { name: 'InnovateHub', Icon: LuHexagon },
]

export function ClientNames({ startIndex = 0, compact = false }) {
  const orderedClients = [...clients.slice(startIndex), ...clients.slice(0, startIndex)]

  return (
    <ul className={compact
      ? 'grid min-w-0 flex-1 grid-cols-1 items-center text-sm font-semibold text-[#546b91] sm:grid-cols-3 md:grid-cols-5'
      : 'flex flex-wrap items-center justify-center gap-4 text-sm font-semibold text-[#546b91] md:gap-0'}>
      {orderedClients.map(({ name, Icon }) => (
        <li key={name} className={compact
          ? 'hidden items-center justify-center gap-1.5 border-blue-200 px-1 first:flex not-first:border-l sm:nth-2:flex sm:nth-3:flex md:flex lg:text-base'
          : 'flex items-center gap-2 first:border-0 md:border-l md:border-blue-200 md:px-5'}>
          <Icon aria-hidden="true" className="size-5" />
          {name}
        </li>
      ))}
    </ul>
  )
}

const arrowClass = 'action-motion grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-blue-100/70 text-blue-700 hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600'

export default function HomeClients() {
  const [startIndex, setStartIndex] = useState(0)

  function moveClients(direction) {
    setStartIndex((index) => (index + direction + clients.length) % clients.length)
  }

  return (
    <section aria-labelledby="home-clients-heading" className="about-section-background home-section-spacing relative isolate overflow-hidden from-[#eef3fc] text-[#102764]">
      <SectionCornerCircles />
      <div className="mx-auto max-w-7xl">
        <SectionReveal as="header" amount={.35} variants={headerContainer} className="text-center">
          <motion.div variants={eyebrowReveal} className="flex items-center justify-center gap-3">
            <span aria-hidden="true" className="h-px w-14 bg-linear-to-l from-blue-400 to-transparent sm:w-24" />
            <p className="type-label inline-flex shrink-0 items-center gap-2 rounded-full bg-white/65 px-4 py-1.5 text-blue-700">
              <LuHeart aria-hidden="true" className="size-4 fill-current" /> Our Clients
            </p>
            <span aria-hidden="true" className="h-px w-14 bg-linear-to-r from-blue-400 to-transparent sm:w-24" />
          </motion.div>
          <motion.h2 id="home-clients-heading" variants={headingReveal} className="type-section mt-3">Our Happy <span className="text-blue-600">Clients</span></motion.h2>
          <motion.p variants={subheadingReveal} className="type-lead mt-3">Trusted by businesses and startups worldwide.</motion.p>
        </SectionReveal>

        <dl className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          <ImpactStatItems renderStat={({ label, value, Icon }, index) => (
            <SectionReveal key={label} variants={reveal} custom={{ y: 20, delay: index * .08 }} className="relative flex min-h-20 flex-col justify-center rounded-2xl border border-white/80 bg-white/65 py-3 pr-2 pl-12 shadow-sm shadow-blue-200/60 first:order-1 nth-2:order-0 nth-[n+3]:order-2 lg:pl-16">
              <dt className="mt-1 text-xs text-[#465b84] sm:text-sm">{label}</dt>
              <dd className="order-first text-xl leading-none font-semibold tabular-nums sm:text-2xl">
                <Icon aria-hidden="true" className="absolute top-1/2 left-3 size-8 -translate-y-1/2 rounded-full bg-blue-100 p-1.5 text-blue-600 lg:left-4 lg:size-10 lg:p-2" />
                {value}
              </dd>
            </SectionReveal>
          )} />
        </dl>

        <SectionReveal variants={reveal} className="mt-5 flex items-center gap-2 rounded-full border border-white/80 bg-white/65 px-3 py-4 sm:gap-4">
          <button type="button" aria-label="Previous client" className={arrowClass} onClick={() => moveClients(-1)}>
            <LuChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <ClientNames startIndex={startIndex} compact />
          <button type="button" aria-label="Next client" className={arrowClass} onClick={() => moveClients(1)}>
            <LuChevronRight aria-hidden="true" className="size-5" />
          </button>
          <span role="status" className="sr-only">First client shown: {clients[startIndex].name}</span>
        </SectionReveal>
      </div>
    </section>
  )
}

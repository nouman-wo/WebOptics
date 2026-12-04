import { useEffect, useRef, useSyncExternalStore } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { LuLayers, LuUsersRound } from 'react-icons/lu'
import { siteLogo } from '../../app/siteAssets.js'
import { ImpactStatItems } from './HomeImpact.jsx'
import { headerContainer, headingReveal, subheadingReveal } from './sectionReveal.js'

const shortViewport = window.matchMedia('(max-height: 550px)')
function subscribeViewport(listener) {
  shortViewport.addEventListener('change', listener)
  return () => shortViewport.removeEventListener('change', listener)
}

const descriptions = {
  'Projects Completed': 'Websites, online stores, and custom applications taken from the first design to launch.',
  'Happy Clients': 'Business owners and teams who have partnered with WebOptics on their digital projects.',
  'Client Rating': 'Our clients’ rating of their experience working with the WebOptics team.',
  'Client Satisfaction': 'The share of clients satisfied with the work we delivered for their business.',
}

const additionalStats = [
  { value: '9', label: 'Digital Services', Icon: LuLayers, description: 'From UX design and development to search, conversion, and ongoing website care.' },
  { value: '5', label: 'Team Specialists', Icon: LuUsersRound, description: 'Full-stack, frontend, backend, UX, and DevOps specialists working together.' },
]

function StatCard({ stat, index, progress, width, animated }) {
  const { value, label, Icon, description = descriptions[label] } = stat
  // Every card follows the same parabola. Its tilt is the tangent at its current position.
  const x = useTransform(() => {
    const cardWidth = Math.min(width.get() * .76, 320)
    const step = cardWidth + 48
    const edge = (width.get() + cardWidth) / 2 + 24
    return edge + index * step - progress.get() * (2 * edge + 5 * step)
  })
  const curvature = useTransform(() => .36 / Math.max(width.get(), 640))
  const y = useTransform(() => curvature.get() * x.get() ** 2)
  const rotate = useTransform(() => Math.atan(2 * curvature.get() * x.get()) * 180 / Math.PI)

  return (
    <motion.li
      style={animated ? { x, y, rotate } : undefined}
      className={animated ? 'col-start-1 row-start-1 w-[min(76vw,320px)]' : 'mx-auto w-full max-w-80'}
    >
      <div className={`group flex aspect-[7/8] [@media(max-height:700px)]:aspect-square flex-col justify-between gap-5 rounded-3xl border p-6 shadow-lg shadow-blue-950/10 transition-shadow duration-300 hover:shadow-xl hover:shadow-blue-950/20 motion-safe:transition-[translate,box-shadow] motion-safe:hover:-translate-y-2 sm:p-7 ${index % 2 ? 'border-blue-500/50 bg-linear-to-br from-blue-600 to-[#123574] text-white' : 'border-blue-100 bg-white text-[#102764]'}`}>
        <div className="flex items-start justify-between gap-2">
          <span className="text-[clamp(3rem,6vw,5rem)] leading-none font-medium tracking-tighter tabular-nums">{value}</span>
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-100 text-blue-700 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110">
            <Icon aria-hidden="true" className="size-5" />
          </span>
        </div>
        <div className="mt-6 border-t border-current/15 pt-4">
          <h3 className="text-xl font-semibold tracking-tight">{label}</h3>
          <p className="mt-2 text-sm leading-relaxed opacity-80">{description}</p>
        </div>
      </div>
    </motion.li>
  )
}

export default function ScrollStats() {
  const section = useRef(null)
  const width = useMotionValue(0)
  const reducedMotion = useReducedMotion()
  const shortScreen = useSyncExternalStore(subscribeViewport, () => shortViewport.matches)
  const animated = !reducedMotion && !shortScreen
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => width.set(entry.contentRect.width))
    observer.observe(section.current)
    return () => observer.disconnect()
  }, [width])

  const renderCard = (stat, index) => (
    <StatCard key={stat.label} stat={stat} index={index} progress={scrollYProgress} width={width} animated={animated} />
  )

  return (
    <section ref={section} aria-labelledby="scroll-stats-title" className={animated ? 'h-[380svh]' : ''}>
      <div className={`about-section-background home-section-spacing isolate flex flex-col items-center gap-3 overflow-hidden text-[#102764] ${animated ? 'sticky top-0 h-svh' : 'relative'}`}>
        <div aria-hidden="true" className="absolute top-5 left-5 -z-10 h-14 w-24 bg-[radial-gradient(circle,#9dc2ff_1px,transparent_1.5px)] bg-size-[14px_14px]" />
        <motion.header
          initial={reducedMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: .65 }}
          variants={headerContainer}
          className="text-center"
        >
          <motion.h2 id="scroll-stats-title" variants={headingReveal} className="type-section">
            Trusted by Teams<br /><span className="text-blue-600">Worldwide</span>
          </motion.h2>
          <motion.p variants={subheadingReveal} className="type-lead mx-auto mt-3 max-w-[42ch]">
            Helping businesses design, build, and grow their digital products.
          </motion.p>
        </motion.header>
        <ul className={animated ? 'grid w-full flex-1 place-items-center' : 'grid w-full max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3'}>
          <ImpactStatItems renderStat={renderCard} />
          {additionalStats.map((stat, index) => renderCard(stat, index + 4))}
        </ul>
        <div className="rounded-xl bg-[#102764] px-5 py-3">
          <img src={siteLogo} alt="WebOptics" className="w-36 sm:w-44" />
        </div>
      </div>
    </section>
  )
}


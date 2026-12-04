import { useRef, useState } from 'react'
import { motion, useInView, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import SectionCornerCircles from './SectionCornerCircles.jsx'
import SectionReveal from './SectionReveal.jsx'
import { headerContainer, headingReveal, subheadingReveal } from './sectionReveal.js'
import { teamMembers } from './teamMembers.js'



const carouselMembers = [
  ...teamMembers,
  { name: 'Hira Malik', role: 'Product Designer', portrait: 'women-47.jpg' },
]

const slides = carouselMembers.map(({ name, role }) => ({
  title: name,
  subtitle: role,
  alt: `Sample portrait for the ${role} profile`,
  src: `${import.meta.env.BASE_URL}images/home/teamPerson.jpg`,
}))

function TeamCard({ member, hidden = false, revealed = true, index = 0 }) {
  const [expanded, setExpanded] = useState(false)
  const reducedMotion = useReducedMotion()
  return (
    <motion.li
      inert={hidden ? true : undefined}
      aria-hidden={hidden || undefined}
      initial={reducedMotion ? false : { opacity: 0, y: 48 }}
      animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 48 }}
      transition={{ duration: reducedMotion ? 0 : 1.3, delay: reducedMotion ? 0 : (index % 3 === 1 ? 0 : 0.22), ease: [0.22, 1, 0.36, 1] }}
      className="group [perspective:1000px] motion-reduce:transform-none"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/80 bg-blue-100 shadow-xl shadow-blue-900/20">
        <img src={member.src} alt={member.alt} className="size-full object-cover object-top motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-105" />
        <div className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 flex h-full flex-col items-center bg-gradient-to-br from-blue-600 to-[#102764] px-5 py-5 text-center text-white motion-safe:transition-transform motion-safe:duration-700 group-hover:translate-y-0 group-focus-within:translate-y-0 ${expanded ? "translate-y-0" : "translate-y-[72%]"}`}>
          <span aria-hidden="true" className={`motion-safe:transition-[flex-grow] motion-safe:duration-700 group-hover:grow group-focus-within:grow ${expanded ? "grow" : "grow-0"}`} />
          <div className="flex flex-col items-center">
            <h3 className="text-xl font-semibold sm:text-2xl">{member.title}</h3>
            <p className="mt-1 text-base text-blue-100">{member.subtitle}</p>
            <div className={`mt-5 flex flex-col items-center motion-safe:transition-opacity motion-safe:duration-500 group-hover:opacity-100 group-focus-within:opacity-100 ${expanded ? "opacity-100" : "opacity-0"}`}>
              <p className="max-w-xs text-base leading-relaxed text-blue-100">Part of the WebOptics team creating thoughtful digital experiences.</p>
              <div aria-label="Social profiles" className="pointer-events-auto relative z-30 mt-5 flex gap-3">
                <motion.a
                  href="https://www.linkedin.com/company/weboptics/"
                  target="_blank"
                  rel="noreferrer"
                  title="LinkedIn"
                  aria-label={`${member.title} on LinkedIn`}
                  onClick={(event) => event.stopPropagation()}
                  whileHover={reducedMotion ? undefined : { y: -4, scale: 1.14, rotate: -6 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.92 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 18 }}
                  className="grid size-10 cursor-pointer place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-xs transition-colors duration-200 hover:bg-white hover:text-[#102764] hover:shadow-lg hover:shadow-blue-950/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <FaLinkedin aria-hidden="true" className="size-4.5" />
                </motion.a>
                <motion.a
                  href="https://github.com/weboptics"
                  target="_blank"
                  rel="noreferrer"
                  title="GitHub"
                  aria-label={`${member.title} on GitHub`}
                  onClick={(event) => event.stopPropagation()}
                  whileHover={reducedMotion ? undefined : { y: -4, scale: 1.14, rotate: 6 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.92 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 18 }}
                  className="grid size-10 cursor-pointer place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-xs transition-colors duration-200 hover:bg-white hover:text-[#102764] hover:shadow-lg hover:shadow-blue-950/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <FaGithub aria-hidden="true" className="size-4.5" />
                </motion.a>
              </div>
            </div>
          </div>
          <span aria-hidden="true" className="grow" />
        </div>
        <button type="button" onClick={() => setExpanded(value => !value)} aria-expanded={expanded} aria-label={(expanded ? "Hide details for " : "Show details for ") + member.title} className="absolute inset-0 z-10 cursor-pointer rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white" />
      </div>
    </motion.li>
  )
}

export default function TeamCarousel({ children }) {
  const section = useRef(null)
  const scrollTrack = useRef(null)
  const [page, setPage] = useState(0)
  const reducedMotion = useReducedMotion()
  const revealed = useInView(section, { once: true, amount: 0.65, margin: '0px 0px -10% 0px' })
  const { scrollYProgress } = useScroll({ target: scrollTrack, offset: ['start start', 'end start'] })

  useMotionValueEvent(scrollYProgress, 'change', value => setPage(value >= .5 ? 1 : 0))

  return (
    <div className="relative" style={{ '--team-scroll-distance': reducedMotion ? '0px' : `${slides.length * 28}svh` }}>
      <div ref={scrollTrack} aria-hidden="true" className="pointer-events-none absolute top-0 h-(--team-scroll-distance) w-px" />
      <div className={reducedMotion ? undefined : 'sticky top-0'}>
        <section id="team" ref={section} aria-labelledby="team-carousel-title" className="about-section-background home-section-spacing relative isolate flex flex-col overflow-hidden text-[#102764]">
          <SectionCornerCircles corners={['top-left', 'bottom-right']} />
          <SectionReveal as="header" amount={.35} variants={headerContainer} className="relative z-10 mx-auto max-w-2xl text-center">
            <motion.h2 id="team-carousel-title" variants={headingReveal} className="type-section">Behind the <span className="text-blue-600">work</span></motion.h2>
            <motion.p variants={subheadingReveal} className="type-lead mx-auto mt-3 max-w-[46ch]">Explore the people behind our design, development, and infrastructure.</motion.p>
          </SectionReveal>
          <div className="relative mx-auto mt-8 w-full max-w-6xl">
            {reducedMotion ? (
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{slides.map(member => <TeamCard key={member.title} member={member} />)}</ul>
            ) : (
              <div className="overflow-hidden">
                <motion.ul animate={{ x: page === 0 ? '0%' : '-50%' }} transition={{ duration: .7, ease: [.22, 1, .36, 1] }} className="grid w-[200%] grid-cols-6 gap-3 sm:gap-6">
                  {slides.map((member, index) => <TeamCard key={member.title} member={member} index={index} revealed={revealed} hidden={Math.floor(index / 3) !== page} />)}
                </motion.ul>
              </div>
            )}
          </div>
        </section>
        {children}
      </div>
      <div aria-hidden="true" className="h-(--team-scroll-distance)" />
    </div>
  )
}

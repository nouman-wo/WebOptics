import { useRef, useState } from 'react'
import { motion, useInView, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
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
  const [flipped, setFlipped] = useState(false)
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
      <div className={`relative aspect-[4/5] rounded-3xl shadow-xl shadow-blue-900/20 [transform-style:preserve-3d] motion-safe:transition-transform motion-safe:duration-700 group-hover:[transform:rotateY(180deg)] group-focus-within:[transform:rotateY(180deg)] ${flipped ? '[transform:rotateY(180deg)]' : ''}`}>
        <div className="absolute inset-0 overflow-hidden rounded-3xl border border-white/80 bg-white [backface-visibility:hidden]">
          <img src={member.src} alt={member.alt} className="size-full object-cover object-top" />
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-blue-300 bg-gradient-to-br from-blue-600 to-[#102764] p-6 text-center text-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <h3 className="text-2xl font-semibold">{member.title}</h3>
          <p className="mt-2 text-blue-100">{member.subtitle}</p>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-blue-100">Part of the WebOptics team creating thoughtful digital experiences.</p>
          <div aria-label="Social profiles" className="mt-6 flex gap-3">
            <span title="LinkedIn" aria-label="LinkedIn profile coming soon" role="img" className="grid size-10 place-items-center rounded-full bg-white/15"><FaLinkedin /></span>
            <span title="GitHub" aria-label="GitHub profile coming soon" role="img" className="grid size-10 place-items-center rounded-full bg-white/15"><FaGithub /></span>
          </div>
        </div>
      </div>
      <button type="button" onClick={() => setFlipped(value => !value)} aria-pressed={flipped} className="mt-3 w-full rounded-lg py-2 text-center text-sm font-semibold text-blue-800 focus-visible:outline-2 focus-visible:outline-blue-600">{flipped ? 'Show photo' : member.title}</button>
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
        <section id="team" ref={section} aria-labelledby="team-carousel-title" className="about-section-background home-section-spacing relative isolate flex flex-col text-[#102764]">
          <span aria-hidden="true" className="pointer-events-none absolute top-24 left-5 -z-10 h-14 w-20 bg-[radial-gradient(circle,#9dc2ff_1px,transparent_1.5px)] bg-size-[14px_14px]" />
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

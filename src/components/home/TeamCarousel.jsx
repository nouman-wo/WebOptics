import { lazy, Suspense, useRef } from 'react'
import { useInView, useReducedMotion, useScroll } from 'framer-motion'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { teamMembers } from './teamMembers.js'

const FlexCarousel = lazy(() => import('../ui/FlexCarousel.jsx'))

const carouselMembers = [
  ...teamMembers,
  { name: 'Hira Malik', role: 'Product Designer', portrait: 'women-47.jpg' },
  { name: 'Hamza Noor', role: 'QA Engineer', portrait: 'men-11.jpg' },
  { name: 'Zara Siddiq', role: 'Project Manager', portrait: 'women-65.jpg' },
]

const slides = carouselMembers.map(({ name, role }) => ({
  title: name,
  subtitle: role,
  alt: `Sample portrait for the ${role} profile`,
  src: `${import.meta.env.BASE_URL}images/home/teamPerson.jpg`,
}))

function MemberCaption({ title, subtitle }) {
  return (
    <span className="flex flex-col items-center">
      <strong className="text-lg leading-tight text-[#102764]">{title}</strong>
      <span className="mt-1 text-sm text-[#526a98]">{subtitle}</span>
      <span aria-hidden="true" className="mt-2 inline-flex gap-2 text-blue-800">
        {[FaLinkedin, FaGithub].map((Icon, index) => (
          <span key={index} className="grid size-7 place-items-center rounded-full bg-blue-100"><Icon className="size-3.5" /></span>
        ))}
      </span>
    </span>
  )
}

export default function TeamCarousel({ children }) {
  const section = useRef(null)
  const scrollTrack = useRef(null)
  const nearby = useInView(section, { once: true, margin: '200px' })
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: scrollTrack, offset: ['start start', 'end start'] })

  return (
    <div className="relative" style={{ '--team-scroll-distance': reducedMotion ? '0px' : `${slides.length * 28}svh` }}>
      <div ref={scrollTrack} aria-hidden="true" className="pointer-events-none absolute top-0 h-(--team-scroll-distance) w-px" />
      <div className={reducedMotion ? undefined : 'sticky top-0'}>
        <section ref={section} aria-labelledby="team-carousel-title" className="about-section-background relative isolate flex flex-col px-5 py-5 text-[#102764] sm:px-[4.25%] sm:py-6">
          <span aria-hidden="true" className="pointer-events-none absolute top-24 left-5 -z-10 h-14 w-20 bg-[radial-gradient(circle,#9dc2ff_1px,transparent_1.5px)] bg-size-[14px_14px]" />
          <header className="relative z-10 mx-auto max-w-2xl text-center">
            <h2 id="team-carousel-title" className="type-section">Behind the <span className="text-blue-600">work</span></h2>
            <p className="mt-1 text-[#465b84]">Explore the people behind our design, development, and infrastructure.</p>
          </header>
          <div className="relative mx-auto mt-1 h-[clamp(420px,62svh,560px)] w-full max-w-[96rem] md:-mt-8">
            {nearby && (
              <Suspense fallback={null}>
                <FlexCarousel items={slides} renderCaption={MemberCaption} preset="liquid" intro="rise" fit="portrait" desktopCards={6} cardHeight={0.54} captionGap={8} radius={16} gap={14} pageProgress={reducedMotion ? undefined : scrollYProgress} captureWheel={false} />
              </Suspense>
            )}
          </div>
        </section>
        {children}
      </div>
      <div aria-hidden="true" className="h-(--team-scroll-distance)" />
    </div>
  )
}

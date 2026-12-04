import { useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { Link } from 'react-router-dom'
import { LuArrowUpRight } from 'react-icons/lu'
import { eyebrowReveal, headerContainer, headingReveal, subheadingReveal } from './sectionReveal.js'

const projects = [
  {
    title: 'Digital storefront',
    category: 'E-commerce',
    description: 'A sample online store experience designed to make product discovery and checkout feel effortless.',
    image: 'p1.png',
  },
  {
    title: 'A stronger presence',
    category: 'Web design & development',
    description: 'A sample website concept built around clear content, intuitive navigation, and responsive design.',
    image: 'p2.jpg',
  },
  {
    title: 'Built for growth',
    category: 'Performance & optimization',
    description: 'A sample optimization project focused on faster pages and a smoother experience across devices.',
    image: 'p3.png',
  },
]

const cursorSpring = { stiffness: 320, damping: 28, mass: 0.4 }
const textEase = [0.22, 1, 0.36, 1]

function HoverProjectImage({ project, overlayOpacity, imageScale, className = '' }) {
  const reduceMotion = useReducedMotion()
  const [hovered, setHovered] = useState(false)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, cursorSpring)
  const y = useSpring(rawY, cursorSpring)

  function handlePointerEnter(event) {
    if (event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    const nextX = event.clientX - rect.left
    const nextY = event.clientY - rect.top
    rawX.jump(nextX)
    rawY.jump(nextY)
    x.jump(nextX)
    y.jump(nextY)
    setHovered(true)
  }

  function handlePointerMove(event) {
    if (event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    rawX.set(event.clientX - rect.left)
    rawY.set(event.clientY - rect.top)
  }

  return (
    <Link
      to="/projects"
      aria-label={`View project: ${project.title}`}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setHovered(false)}
      onPointerCancel={() => setHovered(false)}
      className={`group relative block overflow-hidden rounded-3xl border border-white/85 bg-blue-100 shadow-xl shadow-blue-200/45 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${hovered ? 'cursor-none' : 'cursor-pointer'} ${className}`}
    >
      <motion.img
        src={`${import.meta.env.BASE_URL}images/home/${project.image}`}
        alt={project.title}
        loading="lazy"
        decoding="async"
        style={imageScale && !reduceMotion ? { scale: imageScale } : undefined}
        className="size-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out group-hover:scale-[1.04]"
      />

      {overlayOpacity && (
        <motion.div
          aria-hidden="true"
          style={{ opacity: overlayOpacity }}
          className="pointer-events-none absolute inset-0 bg-[#dbe8fb] backdrop-blur-[2px]"
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#081534]/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <AnimatePresence>
        {hovered && (
          <motion.span
            aria-hidden="true"
            style={{ left: x, top: y }}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.72, filter: 'blur(4px)' }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.78, filter: 'blur(4px)' }}
            transition={{ duration: 0.22, ease: textEase }}
            className="pointer-events-none absolute z-20 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full border border-blue-200/40 bg-[#0d1d42]/92 px-4 py-2 text-xs font-semibold tracking-wide whitespace-nowrap text-white shadow-[0_12px_30px_rgba(8,18,52,0.45)] backdrop-blur-md"
          >
            View Project
            <LuArrowUpRight className="size-3.5 text-blue-300" />
          </motion.span>
        )}
      </AnimatePresence>
    </Link>
  )
}

function ProjectContent({ project }) {
  return (
    <article className="grid items-center gap-5 lg:grid-cols-[.7fr_1.3fr] lg:gap-12">
      <div>
        <p className="text-sm font-semibold text-blue-600">{project.category}</p>
        <h3 className="mt-2 text-[clamp(1.4rem,2.5vw,3rem)] leading-[1.05] font-semibold tracking-tight sm:whitespace-nowrap">
          {project.title}
        </h3>
        <p className="mt-3 max-w-md text-lg leading-relaxed text-[#465b84] sm:text-xl">
          {project.description}
        </p>
        <Link
          to="/projects"
          className="group mt-5 inline-flex items-center gap-3 rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          Explore projects
          <LuArrowUpRight aria-hidden="true" className="size-4 motion-safe:transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </Link>
      </div>
      <HoverProjectImage project={project} className="h-[min(35svh,320px)] w-full lg:h-[min(62svh,590px)]" />
    </article>
  )
}

function ProjectText({ project, index, activeIndex }) {
  const active = index === activeIndex
  const offsetY = active ? 0 : index < activeIndex ? -26 : 26

  return (
    <motion.div
      aria-hidden={!active}
      inert={!active ? true : undefined}
      className="col-start-1 row-start-1"
      initial={false}
      animate={{
        opacity: active ? 1 : 0,
        y: offsetY,
        scale: active ? 1 : 0.98,
        filter: active ? 'blur(0px)' : 'blur(6px)',
      }}
      transition={{ duration: 0.65, ease: textEase }}
      style={{ pointerEvents: active ? 'auto' : 'none' }}
    >
      <div className="flex items-center gap-3">
        <span className="rounded-full bg-blue-100/80 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-blue-700">
          {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
        </span>
        <p className="text-sm font-semibold text-blue-600">{project.category}</p>
      </div>
      <h3 className="mt-2.5 text-[clamp(1.4rem,2.5vw,3rem)] leading-[1.05] font-semibold tracking-tight sm:whitespace-nowrap">
        {project.title}
      </h3>
      <p className="mt-3 max-w-md text-lg leading-relaxed text-[#465b84] sm:text-xl">
        {project.description}
      </p>
      <Link
        to="/projects"
        className="group mt-5 inline-flex items-center gap-3 rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-400/40 transition-colors hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
      >
        <span className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1">
          Explore projects
        </span>
        <LuArrowUpRight aria-hidden="true" className="size-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1" />
      </Link>
    </motion.div>
  )
}

function ProjectImage({ project, index, progress }) {
  const position = useTransform(progress, (value) => value * (projects.length - 1))
  const distance = useTransform(position, (value) => Math.min(1, Math.abs(value - index)))
  const overlayOpacity = useTransform(distance, [0, 1], [0, 0.62])
  const imageScale = useTransform(distance, [0, 1], [1, 0.94])

  return (
    <div className="h-[min(46svh,420px)] shrink-0 py-1.5 lg:h-[min(65svh,600px)]">
      <HoverProjectImage
        project={project}
        overlayOpacity={overlayOpacity}
        imageScale={imageScale}
        className="size-full"
      />
    </div>
  )
}

function ProjectImages({ progress }) {
  const y = useTransform(progress, [0, 1], ['0%', '-66.6667%'])

  return (
    <div className="h-[min(46svh,420px)] overflow-hidden lg:h-[min(65svh,600px)]">
      <motion.div style={{ y }} className="flex flex-col will-change-transform">
        {projects.map((project, index) => (
          <ProjectImage key={project.title} project={project} index={index} progress={progress} />
        ))}
      </motion.div>
    </div>
  )
}

export default function FeaturedProjects() {
  const section = useRef(null)
  const reducedMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.35,
    restDelta: 0.0005,
  })

  useMotionValueEvent(smoothProgress, 'change', (value) => {
    const nextIndex = Math.min(projects.length - 1, Math.max(0, Math.round(value * (projects.length - 1))))
    if (nextIndex !== activeIndex) {
      setActiveIndex(nextIndex)
    }
  })

  return (
    <section
      id="projects"
      ref={section}
      aria-labelledby="featured-projects-title"
      className={`bg-white text-[#102764] ${reducedMotion ? '' : 'h-[300svh]'}`}
    >
      <div className={`home-section-spacing relative isolate overflow-hidden bg-white ${reducedMotion ? '' : 'sticky top-0 flex h-svh flex-col justify-center'}`}>
        <span aria-hidden="true" className="pointer-events-none absolute top-10 left-6 -z-10 h-20 w-28 bg-[radial-gradient(circle,#9dc2ff_1.5px,transparent_2px)] bg-size-[16px_16px]" />
        <div className="mx-auto w-full max-w-[1800px]">
          <motion.header
            initial={reducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={headerContainer}
            className="mx-auto max-w-2xl text-center"
          >
            <motion.p variants={eyebrowReveal} className="type-label inline-flex rounded-full bg-blue-100/75 px-4 py-2 text-blue-700">
              Our work
            </motion.p>
            <motion.h2 id="featured-projects-title" variants={headingReveal} className="type-section mt-3">
              Featured <span className="text-blue-600">projects</span>
            </motion.h2>
            <motion.p variants={subheadingReveal} className="type-lead mx-auto mt-3 max-w-xl">
              Explore ideas shaped around better experiences and meaningful business goals.
            </motion.p>
          </motion.header>

          {reducedMotion ? (
            <div className="mt-8 space-y-12">
              {projects.map((project) => (
                <ProjectContent key={project.title} project={project} />
              ))}
            </div>
          ) : (
            <div className="mt-8 grid items-center gap-6 lg:grid-cols-[.7fr_1.3fr] lg:gap-12">
              <div className="grid">
                {projects.map((project, index) => (
                  <ProjectText key={project.title} project={project} index={index} activeIndex={activeIndex} />
                ))}
              </div>
              <ProjectImages progress={smoothProgress} />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

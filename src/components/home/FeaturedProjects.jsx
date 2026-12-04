import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { LuArrowUpRight } from 'react-icons/lu'

const projects = [
  { title: 'Digital storefront', category: 'E-commerce', description: 'A sample online store experience designed to make product discovery and checkout feel effortless.', image: 'p1.png' },
  { title: 'A stronger  presence', category: 'Web design & development', description: 'A sample website concept built around clear content, intuitive navigation, and responsive design.', image: 'p2.png' },
  { title: 'Built for growth', category: 'Performance & optimization', description: 'A sample optimization project focused on faster pages and a smoother experience across devices.', image: 'p3.jpg' },
]

function ProjectContent({ project }) {
  return (
    <article className="grid items-center gap-5 lg:grid-cols-[.7fr_1.3fr] lg:gap-12">
      <div>
        <p className="text-sm font-semibold text-blue-600">{project.category}</p>
        <h3 className="mt-2 text-[clamp(1.4rem,2.5vw,3rem)] sm:whitespace-nowrap leading-[1.05] font-semibold tracking-tight">{project.title}</h3>
        <p className="mt-3 max-w-md text-lg leading-relaxed text-[#465b84] sm:text-xl">{project.description}</p>
        <Link to="/projects" className="group mt-5 inline-flex items-center gap-3 rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">
          Explore projects <LuArrowUpRight aria-hidden="true" className="size-4 motion-safe:transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </Link>
      </div>
      <div className="overflow-hidden rounded-3xl border border-white/80 bg-blue-100 shadow-xl shadow-blue-200/40">
        <img src={`${import.meta.env.BASE_URL}images/home/${project.image}`} alt="" loading="lazy" className="h-[min(35svh,320px)] w-full object-cover lg:h-[min(62svh,590px)]" />
      </div>
    </article>
  )
}



function ProjectText({ project, index, progress }) {
  const [active, setActive] = useState(index === 0)
  useMotionValueEvent(progress, 'change', value => setActive(Math.min(projects.length - 1, Math.floor(value * projects.length)) === index))
  return (
    <motion.div aria-hidden={!active} inert={!active ? true : undefined} className="col-start-1 row-start-1" initial={false} animate={{ opacity: active ? 1 : 0, y: active ? 0 : 24, filter: active ? 'blur(0px)' : 'blur(5px)' }} transition={{ duration: .55, ease: [.22, 1, .36, 1] }} style={{ pointerEvents: active ? 'auto' : 'none' }}>
      <p className="text-sm font-semibold text-blue-600">{project.category}</p>
      <h3 className="mt-2 text-[clamp(1.4rem,2.5vw,3rem)] sm:whitespace-nowrap leading-[1.05] font-semibold tracking-tight">{project.title}</h3>
      <p className="mt-3 max-w-md text-lg leading-relaxed text-[#465b84] sm:text-xl">{project.description}</p>
      <Link to="/projects" className="group mt-5 inline-flex items-center gap-3 rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-900"><span className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1">Explore projects</span> <LuArrowUpRight aria-hidden="true" className="size-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1" /></Link>
    </motion.div>
  )
}

function ProjectImage({ project, index, progress }) {
  const position = useTransform(progress, value => value * (projects.length - 1))
  const opacity = useTransform(position, value => Math.min(1, Math.abs(value - index) * 2) * .7)
  return (
    <div className="group relative h-[min(46svh,420px)] shrink-0 overflow-hidden rounded-3xl border border-white/80 bg-blue-100 lg:h-[min(65svh,600px)]">
      <img src={import.meta.env.BASE_URL + 'images/home/' + project.image} alt="" loading="lazy" className="size-full object-cover motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-[1.04]" />
      <motion.div aria-hidden="true" style={{ opacity }} className="pointer-events-none absolute inset-0 bg-[#dbe8fb] backdrop-blur-[2px]" />
    </div>
  )
}

function ProjectImages({ progress }) {
  const y = useTransform(progress, [0, 1], ['0%', '-66.6667%'])
  return (
    <div className="h-[min(46svh,420px)] overflow-hidden lg:h-[min(65svh,600px)]">
      <motion.div style={{ y }} className="flex flex-col gap-4">
        {projects.map((project, index) => <ProjectImage key={project.title} project={project} index={index} progress={progress} />)}
      </motion.div>
    </div>
  )
}

export default function FeaturedProjects() {
  const section = useRef(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })

  return (
    <section ref={section} aria-labelledby="featured-projects-title" className={`about-section-background text-[#102764] ${reducedMotion ? '' : 'h-[300svh]'}`}>
      <div className={`px-5 py-8 sm:px-8 ${reducedMotion ? '' : 'sticky top-0 flex h-svh flex-col justify-center'}`}>
        <div className="mx-auto w-full max-w-[1800px]">
          <header className="mx-auto max-w-2xl text-center">
            <p className="type-label inline-flex rounded-full bg-blue-100/75 px-4 py-2 text-blue-700">Our work</p>
            <h2 id="featured-projects-title" className="type-section mt-3">Featured <span className="text-blue-600">projects</span></h2>
            <p className="type-lead mx-auto mt-2 max-w-xl text-[#465b84]">Explore ideas shaped around better experiences and meaningful business goals.</p>
          </header>
          {reducedMotion ? (
            <div className="mt-8 space-y-12">{projects.map(project => <ProjectContent key={project.title} project={project} />)}</div>
          ) : (
            <div className="mt-8 grid items-center gap-6 lg:grid-cols-[.7fr_1.3fr] lg:gap-12">
              <div className="grid">{projects.map((project, index) => <ProjectText key={project.title} project={project} index={index} progress={scrollYProgress} />)}</div>
              <ProjectImages progress={scrollYProgress} />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

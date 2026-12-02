import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  FiArrowRight, FiCode, FiHeadphones, FiLayout, FiRefreshCw,
  FiSearch, FiShoppingCart, FiTrendingUp, FiZap,
} from 'react-icons/fi'
import { LuPuzzle } from 'react-icons/lu'
import SectionCornerCircles from './SectionCornerCircles.jsx'
import SectionReveal from './SectionReveal.jsx'
import { sectionReveal as reveal } from './sectionReveal.js'

const MotionLink = motion.create(Link)
const cardEntrances = [{ x: -18 }, { y: 18 }, { x: 18 }]

const cardInteraction = {
  rest: { y: 0, scale: 1 },
  active: { y: -4, scale: 1 },
  pressed: { y: 0, scale: .98 },
}

const iconInteraction = { rest: { scale: 1 }, active: { scale: 1.08 } }
const arrowInteraction = { rest: { x: 0 }, active: { x: 3 } }
const cardTransition = { type: 'spring', stiffness: 340, damping: 25 }

const services = [
  {
    id: 'web-design',
    title: 'Web Design / UX',
    description: ['Responsive websites that make', 'navigation simple and guide', 'visitors to their next step.'],
    Icon: FiLayout,
  },
  {
    id: 'web-development',
    title: 'Web Development',
    description: ['Fast, maintainable websites', 'and web apps that support', 'your everyday workflows.'],
    Icon: FiCode,
  },
  {
    id: 'e-commerce',
    title: 'E-Commerce Solutions',
    description: ['Online stores with clear pages,', 'easy checkout, and room for', 'your business to grow.'],
    Icon: FiShoppingCart,
  },
  {
    id: 'seo',
    title: 'Search Engine Optimization',
    description: ['Technical and on-page SEO', 'that helps customers find', 'your website in search results.'],
    Icon: FiSearch,
  },
  {
    id: 'wordpress-speed',
    title: 'WordPress Speed Optimization',
    description: ['Speed up your WordPress site', 'with optimized images, scripts,', 'and smarter caching.'],
    Icon: FiZap,
  },
  {
    title: 'Conversion Rate Optimization',
    description: ['Use data to improve layouts,', 'refine calls to action, and', 'make checkout easier.'],
    Icon: FiRefreshCw,
  },
  {
    title: 'Plugin Development',
    description: ['Custom WordPress plugins', 'that add useful features and', 'fit the way your team works.'],
    Icon: LuPuzzle,
  },
  {
    title: 'Continuous Improvements',
    description: ['Refine your website over time', 'using customer feedback and', 'your changing business needs.'],
    Icon: FiTrendingUp,
  },
  {
    id: 'maintenance',
    title: 'Maintenance & Support',
    description: ['Keep your website running', 'with regular updates, backups,', 'and ongoing security checks.'],
    Icon: FiHeadphones,
  },
]

export default function HomeServices() {
  const reduceMotion = useReducedMotion()
  const cardMotion = reduceMotion ? {} : {
    variants: cardInteraction,
    initial: 'rest',
    animate: 'rest',
    whileHover: 'active',
    whileFocus: 'active',
    whileTap: 'pressed',
    transition: cardTransition,
  }

  return (
    <section
      id="services"
      tabIndex={-1}
      aria-labelledby="home-services-heading"
      className="relative isolate overflow-hidden rounded-t-2xl bg-[#eef3fc] px-5 pt-10 pb-14 text-[#102764] sm:px-[4.25%]"
    >
      <SectionCornerCircles corners={['top-left', 'bottom-right']} />

      <div className="mx-auto max-w-7xl">
        <SectionReveal as="header" className="mx-auto max-w-xl text-center">
          <motion.div variants={reveal} custom={{ y: -10 }} className="flex items-center justify-center gap-4 sm:gap-5">
            <span aria-hidden="true" className="h-px w-12 bg-linear-to-l from-blue-200 to-transparent sm:w-20" />
            <p className="type-label inline-flex items-center gap-2 rounded-full bg-blue-100/65 px-4 py-1.5 text-blue-700">
              <span aria-hidden="true" className="size-2 rounded-full bg-blue-600" />
              Our Services
            </p>
            <span aria-hidden="true" className="h-px w-12 bg-linear-to-r from-blue-200 to-transparent sm:w-20" />
          </motion.div>
          <motion.h2 id="home-services-heading" variants={reveal} custom={{ x: -18, y: 0, delay: .09 }} className="type-section mt-2">What we <span className="text-blue-600">do</span></motion.h2>
          <motion.p variants={reveal} custom={{ x: 14, y: 6, delay: .17 }} className="type-lead mx-auto mt-2 max-w-[48ch] text-[#465b84]">
            We design, build, and improve websites that are easier to find, faster to use, and simpler to maintain.
          </motion.p>
        </SectionReveal>

        <ul className="mt-7 grid auto-rows-fr gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {services.map(({ id, title, description, Icon }, index) => (
            <SectionReveal
              as="li"
              key={title}
              id={id}
              tabIndex={id ? -1 : undefined}
              variants={reveal}
              custom={{ y: 0, ...cardEntrances[index % cardEntrances.length], delay: (index % cardEntrances.length) * .08 }}
              className="scroll-mt-4 sm:last:col-span-2 xl:last:col-span-1"
            >
              <MotionLink
                {...cardMotion}
                to="/services"
                aria-label={`Explore services, including ${title}`}
                className="group flex h-full min-h-28 items-start gap-3 rounded-2xl border border-white/90 bg-linear-to-br from-white/75 to-white/30 p-4 shadow-sm shadow-blue-200/60 transition-[background-color,border-color,box-shadow] duration-300 hover:border-blue-200 hover:bg-white/55 hover:shadow-lg hover:shadow-blue-200/60 focus-visible:border-blue-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 motion-reduce:transition-none xl:gap-4 xl:p-5"
              >
                <motion.span variants={iconInteraction} transition={cardTransition} aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-xl bg-blue-100/80 text-blue-600 shadow-sm shadow-blue-200/70 xl:size-14">
                  <Icon className="size-7" />
                </motion.span>
                <div className="min-w-0 flex-1">
                  <h3 className="type-card-title text-base xl:text-[.9375rem]">{title}</h3>
                  <p className="mt-1 text-sm leading-snug text-[#465b84]">
                    {description.map((line) => <span key={line} className="xl:block">{line}{' '}</span>)}
                  </p>
                </div>
                <motion.span variants={arrowInteraction} transition={cardTransition} aria-hidden="true" className="grid size-8 shrink-0 place-items-center self-center rounded-full bg-blue-100/65 text-blue-600 transition-colors group-hover:bg-blue-200 group-focus-visible:bg-blue-200 motion-reduce:transition-none xl:size-9">
                  <FiArrowRight className="size-4" />
                </motion.span>
              </MotionLink>
            </SectionReveal>
          ))}
        </ul>

        <SectionReveal variants={reveal} className="mt-9 flex items-center justify-center gap-5 sm:gap-6">
          <span aria-hidden="true" className="h-px w-36 bg-linear-to-l from-blue-500 to-transparent" />
          <Link to="/services" className="action-motion type-action inline-flex min-h-12 shrink-0 items-center gap-3 primary-button px-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">
            Explore Our Services <FiArrowRight aria-hidden="true" className="size-4" />
          </Link>
          <span aria-hidden="true" className="h-px w-36 bg-linear-to-r from-blue-500 to-transparent" />
        </SectionReveal>
      </div>
    </section>
  )
}

import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiCode, FiHeadphones, FiLayout, FiRefreshCw, FiSearch, FiShoppingCart, FiTrendingUp, FiZap } from 'react-icons/fi'
import { LuPuzzle } from 'react-icons/lu'
import SectionReveal from '../home/SectionReveal.jsx'

const services = [
  { id: 'web-design', title: 'Web Design / UX', description: 'Responsive websites that make navigation simple and guide visitors to their next step.', Icon: FiLayout },
  { id: 'web-development', title: 'Web Development', description: 'Fast, maintainable websites and web apps that support your everyday workflows.', Icon: FiCode },
  { id: 'e-commerce', title: 'E-Commerce Solutions', description: 'Online stores with clear pages, easy checkout, and room for your business to grow.', Icon: FiShoppingCart },
  { id: 'seo', title: 'Search Engine Optimization', description: 'Technical and on-page SEO that helps customers find your website in search results.', Icon: FiSearch },
  { id: 'wordpress-speed', title: 'WordPress Speed Optimization', description: 'Speed up your WordPress site with optimized images, scripts, and smarter caching.', Icon: FiZap },
  { title: 'Conversion Rate Optimization', description: 'Use data to improve layouts, refine calls to action, and make checkout easier.', Icon: FiRefreshCw },
  { title: 'Plugin Development', description: 'Custom WordPress plugins that add useful features and fit the way your team works.', Icon: LuPuzzle },
  { title: 'Continuous Improvements', description: 'Refine your website over time using customer feedback and changing business needs.', Icon: FiTrendingUp },
  { id: 'maintenance', title: 'Maintenance & Support', description: 'Keep your website running with regular updates, backups, and ongoing security checks.', Icon: FiHeadphones },
]

export default function ServicesList() {
  const reduceMotion = useReducedMotion()

  return (
    <section aria-labelledby="services-list-heading" className="bg-[#f7f9ff] px-5 py-14 text-[#102764] sm:px-8 sm:py-16 lg:px-[4.25%]">
      <div className="mx-auto max-w-7xl">
        <SectionReveal as="header" className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[.16em] text-blue-600">How we help</p>
          <h2 id="services-list-heading" className="type-section mt-3">Digital services built <span className="text-blue-600">around you</span></h2>
          <p className="mt-3 text-base leading-7 text-[#526586]">From the first design to ongoing improvements, get the right support for your next step.</p>
        </SectionReveal>
        <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ id, title, description, Icon }, index) => (
            <SectionReveal as="li" key={title} id={id} amount={0.2} custom={{ y: 20, delay: (index % 3) * 0.06 }}>
              <motion.div whileHover={reduceMotion ? undefined : { y: -5 }} transition={{ type: 'spring', stiffness: 320, damping: 24 }} className="h-full">
                <Link to="/contact" className="group flex h-full min-h-40 items-start gap-4 rounded-2xl border border-white bg-white/80 p-5 shadow-sm shadow-blue-200/50 transition-[border-color,box-shadow] hover:border-blue-200 hover:shadow-lg hover:shadow-blue-200/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 motion-reduce:transition-none">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-blue-100/80 text-blue-600 transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"><Icon className="size-6" aria-hidden="true" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-base font-semibold leading-snug">{title}</span>
                    <span className="mt-2 block text-sm leading-6 text-[#526586]">{description}</span>
                  </span>
                  <FiArrowRight aria-hidden="true" className="mt-1 size-4 shrink-0 text-blue-500 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                </Link>
              </motion.div>
            </SectionReveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

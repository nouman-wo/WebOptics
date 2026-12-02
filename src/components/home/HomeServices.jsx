import SectionCornerCircles from './SectionCornerCircles.jsx'
import { Link } from 'react-router-dom'
import {
  FiArrowRight, FiCode, FiHeadphones, FiLayout, FiRefreshCw,
  FiSearch, FiShoppingCart, FiTrendingUp, FiZap,
} from 'react-icons/fi'
import { LuPuzzle } from 'react-icons/lu'

const services = [
  {
    id: 'web-design',
    title: 'Web Design / UX',
    description: 'Responsive design that makes your site easy to use and guides visitors to the next step.',
    Icon: FiLayout,
  },
  {
    id: 'web-development',
    title: 'Web Development',
    description: 'Fast, maintainable websites and web platforms built around your business requirements.',
    Icon: FiCode,
  },
  {
    id: 'e-commerce',
    title: 'E-Commerce Solutions',
    description: 'Online stores with clear product pages, straightforward checkout, and room to grow.',
    Icon: FiShoppingCart,
  },
  {
    id: 'seo',
    title: 'Search Engine Optimization',
    description: 'Technical and on-page SEO that helps the right people find your site in search.',
    Icon: FiSearch,
  },
  {
    id: 'wordpress-speed',
    title: 'WordPress Speed Optimization',
    description: 'Improve load times by tuning images, scripts, and caching on your WordPress site.',
    Icon: FiZap,
  },
  {
    title: 'Conversion Rate Optimization',
    description: 'Use data to improve layouts, calls to action, and the steps visitors take before converting.',
    Icon: FiRefreshCw,
  },
  {
    title: 'Plugin Development',
    description: 'Add the features your WordPress site needs with a plugin built for your workflow.',
    Icon: LuPuzzle,
  },
  {
    title: 'Continuous Improvements',
    description: 'Refine your site over time as you learn what works and your business needs change.',
    Icon: FiTrendingUp,
  },
  {
    id: 'maintenance',
    title: 'Maintenance & Support',
    description: 'Keep your site running smoothly with regular updates, backups, and security monitoring.',
    Icon: FiHeadphones,
  },
]

export default function HomeServices() {
  return (
    <section
      aria-labelledby="home-services-heading"
      className="relative isolate overflow-hidden rounded-t-2xl bg-[#eef3fc] px-5 pt-10 pb-14 text-[#102764] sm:px-[4.25%]"
    >
      <SectionCornerCircles corners={['top-left', 'bottom-right']} />

      <div className="mx-auto max-w-7xl">
        <header className="mx-auto max-w-xl text-center">
          <div className="flex items-center justify-center gap-4 sm:gap-5">
            <span aria-hidden="true" className="h-px w-12 bg-linear-to-l from-blue-200 to-transparent sm:w-20" />
            <p className="type-label inline-flex items-center gap-2 rounded-full bg-blue-100/65 px-4 py-1.5 text-blue-700">
              <span aria-hidden="true" className="size-2 rounded-full bg-blue-600" />
              Our Services
            </p>
            <span aria-hidden="true" className="h-px w-12 bg-linear-to-r from-blue-200 to-transparent sm:w-20" />
          </div>
          <h2 id="home-services-heading" className="type-section mt-2">What we <span className="text-blue-600">do</span></h2>
          <p className="type-lead mx-auto mt-2 max-w-[48ch] text-[#465b84]">
            We design, build, and improve websites that are easier to find, faster to use, and simpler to maintain.
          </p>
        </header>

        <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ id, title, description, Icon }) => (
            <li key={title} id={id} tabIndex={id ? -1 : undefined} className="scroll-mt-4 sm:last:col-span-2 lg:last:col-span-1">
              <Link
                to="/services"
                aria-label={`Explore services, including ${title}`}
                className="action-motion group flex h-full min-h-28 items-start gap-3 rounded-2xl border border-white/90 bg-linear-to-br from-white/75 to-white/30 p-4 shadow-sm shadow-blue-200/60 hover:bg-white/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 xl:gap-4 xl:p-5"
              >
                <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-xl bg-blue-100/80 text-blue-600 shadow-sm shadow-blue-200/70 xl:size-14">
                  <Icon className="size-7" />
                </span>
                <div className="min-w-0 flex-1 self-center">
                  <h3 className="type-card-title text-base">{title}</h3>
                  <p className="mt-1 text-sm leading-snug text-[#465b84]">{description}</p>
                </div>
                <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center self-center rounded-full bg-blue-100/65 text-blue-600 group-hover:bg-blue-200 xl:size-9">
                  <FiArrowRight className="size-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-9 flex items-center justify-center gap-5 sm:gap-6">
          <span aria-hidden="true" className="h-px w-36 bg-linear-to-l from-blue-500 to-transparent" />
          <Link to="/services" className="action-motion type-action inline-flex min-h-12 shrink-0 items-center gap-3 primary-button px-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">
            Explore Our Services <FiArrowRight aria-hidden="true" className="size-4" />
          </Link>
          <span aria-hidden="true" className="h-px w-36 bg-linear-to-r from-blue-500 to-transparent" />
        </div>
      </div>
    </section>
  )
}

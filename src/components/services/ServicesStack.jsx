import { motion, useReducedMotion } from 'framer-motion'
import { FiArrowUpRight, FiCode, FiHeadphones, FiLayout, FiSearch, FiShoppingCart, FiZap } from 'react-icons/fi'
import { LuPuzzle, LuRefreshCw, LuTrendingUp } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import SectionCornerCircles from '../home/SectionCornerCircles.jsx'
import SectionReveal from '../home/SectionReveal.jsx'
import { eyebrowReveal, headerContainer, headingReveal, subheadingReveal } from '../home/sectionReveal.js'

const imagePath = (name) => `${import.meta.env.BASE_URL}images/home/${name}`

const stackedServices = [
  { title: 'Web Design / UX', detail: ['Give each page a clear purpose,', 'make the next step feel obvious,', 'and simplify navigation on smaller screens.'], Icon: FiLayout, image: 'web deisgn.png' },
  { title: 'Web Development', detail: ['Build fast websites around the tasks', 'your team handles every day, with', 'room to grow as demand increases.'], Icon: FiCode, image: 'web dev.png' },
  { title: 'E-Commerce Solutions', detail: ['Help shoppers quickly find relevant products,', 'compare the details that matter most,', 'and check out in fewer steps.'], Icon: FiShoppingCart, image: 'ecomerce.png' },
  { title: 'Search Engine Optimization', detail: ['Help customers discover your business through', 'clear page titles, useful search content,', 'and pages search engines can crawl.'], Icon: FiSearch, image: 'seo.png' },
  { title: 'WordPress Speed Optimization', detail: ['Speed up your slowest WordPress pages', 'with smaller images, lighter scripts, and', 'caching tuned for repeat site visits.'], Icon: FiZap, image: 'wordpressspeed optimization.png' },
  { title: 'Conversion Rate Optimization', detail: ['See where visitors leave your site,', 'test changes at those points, and', 'make the next step feel easier.'], Icon: LuRefreshCw, image: 'cro.png' },
  { title: 'Plugin Development', detail: ['Add the features your team needs', 'with custom WordPress plugins that fit', 'the tools you already use daily.'], Icon: LuPuzzle, image: 'plugiindev.png' },
  { title: 'Continuous Improvements', detail: ['Turn feedback from real visitors into', 'small, focused updates that make your', 'website easier to use over time.'], Icon: LuTrendingUp, image: 'web dev.png' },
  { title: 'Maintenance & Support', detail: ['Keep your website running smoothly with', 'scheduled updates, dependable backups, and support', 'when something needs a closer look.'], Icon: FiHeadphones, image: 'web deisgn.png' },
]

export default function ServicesStack() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="services" aria-labelledby="services-stack-heading" className="about-section-background home-section-spacing relative isolate overflow-clip text-[#102764]">
      <SectionCornerCircles corners={['top-left', 'bottom-right']} />
      <div className="mx-auto max-w-6xl">
        <SectionReveal as="header" amount={.35} variants={headerContainer} className="mx-auto mb-10 max-w-2xl text-center">
          <motion.p variants={eyebrowReveal} className="type-label text-blue-700">Made to Work Together</motion.p>
          <motion.h2 id="services-stack-heading" variants={headingReveal} className="type-section mt-3">One partner. <span className="text-blue-600">Every next step.</span></motion.h2>
          <motion.p variants={subheadingReveal} className="type-lead mx-auto mt-3 max-w-[46ch]">Scroll through the capabilities that help turn your goals into dependable digital products.</motion.p>
        </SectionReveal>

        <ol className="space-y-5">
          {stackedServices.map(({ title, detail, Icon, image }, index) => (
            <li key={title} className="sticky" style={{ top: `calc(clamp(12px, 4vh, 52px) + ${index} * clamp(5px, 1.5vh, 15px))`, zIndex: index + 1 }}>
              <motion.article
                initial={reduceMotion ? false : { y: 18 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="relative isolate grid min-h-[320px] grid-cols-1 overflow-hidden rounded-3xl border border-white/90 bg-[#eaf2ff] text-[#102764] shadow-xl shadow-blue-200/50 sm:min-h-[365px] sm:grid-cols-[55%_45%] lg:min-h-[400px]"
              >
                <div className="relative z-10 flex flex-col justify-center p-4 sm:p-8 lg:p-10">
                  <div>
                    <span className="mb-3 grid size-12 place-items-center rounded-2xl border border-blue-100 bg-white/85 text-blue-600 shadow-sm sm:size-14"><Icon aria-hidden="true" className="size-6 sm:size-7" /></span>
                    <h3 className="whitespace-nowrap text-[clamp(1rem,5vw,1.85rem)] leading-tight font-semibold tracking-tight sm:text-[clamp(1rem,2.45vw,2.25rem)]">{title}</h3>
                  </div>
                  <div>
                    <p className="mt-2 text-base leading-relaxed text-[#465b84] lg:text-lg">
                      {detail.map(line => <span key={line} className="lg:block">{line}{' '}</span>)}
                    </p>
                    <Link to="/contact" className="group mt-5 inline-flex min-h-11 items-center gap-3 rounded-full bg-linear-to-r from-blue-600 to-blue-900 px-5 text-sm font-semibold text-white shadow-sm hover:shadow-lg hover:shadow-blue-600/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 motion-safe:transition motion-safe:duration-300 motion-safe:hover:-translate-y-0.5">
                    Discuss this service <FiArrowUpRight aria-hidden="true" className="size-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1" />
                    </Link>
                  </div>
                </div>
                <div aria-hidden="true" className="relative min-h-44 overflow-hidden sm:absolute sm:inset-y-0 sm:right-0 sm:w-[58%]">
                  <img src={imagePath(image)} alt="" className="absolute inset-0 size-full object-cover object-center sm:object-contain sm:object-right" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#eaf2ff] via-transparent to-transparent sm:bg-gradient-to-r sm:from-[#eaf2ff] sm:via-[#eaf2ff]/35 sm:to-transparent" />
                </div>
              </motion.article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

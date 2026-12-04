import { useCallback, useRef, useState, useSyncExternalStore } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  LuArrowRight,
  LuGlobe,
  LuHandshake,
  LuHeart,
  LuHexagon,
  LuLayers,
  LuMoveVertical,
  LuShoppingBag,
  LuTrendingUp,
  LuWorkflow,
  LuZap,
} from 'react-icons/lu'
import InfiniteSpiral from '../ui/InfiniteSpiral.jsx'
import SectionCornerCircles from './SectionCornerCircles.jsx'
import SectionReveal from './SectionReveal.jsx'
import { eyebrowReveal, headerContainer, headingReveal, sectionReveal as reveal, subheadingReveal } from './sectionReveal.js'

const baseUrl = import.meta.env.BASE_URL

const shortViewport = window.matchMedia('(max-height: 550px)')
function subscribeViewport(listener) {
  shortViewport.addEventListener('change', listener)
  return () => shortViewport.removeEventListener('change', listener)
}

const clientShowcaseItems = [
  {
    id: 'techvision',
    src: baseUrl + "images/home/c1.png",
    alt: 'TechVision custom web platform showcase',
    label: 'TechVision',
    category: 'Web Development',
    metric: '3.1x Faster Load Time',
    summary: 'Re-engineered their core SaaS marketing and product portal with a modular React architecture.',
    Icon: LuWorkflow,
  },
  {
    id: 'dreamstore',
    src: baseUrl + "images/home/c2.jpg",
    alt: 'DreamStore e-commerce storefront showcase',
    label: 'DreamStore',
    category: 'E-commerce Solutions',
    metric: '+68% Checkout Conversion',
    summary: 'Streamlined product discovery and mobile checkout flow for a rapidly scaling online retail brand.',
    Icon: LuShoppingBag,
  },
  {
    id: 'nextgen',
    src: baseUrl + "images/home/c3.jpg",
    alt: 'NextGen UX and brand interface redesign',
    label: 'NextGen',
    category: 'Web Design & UX',
    metric: '+112% Engaged Sessions',
    summary: 'Crafted a modern design system and responsive experience tailored for enterprise buyers.',
    Icon: LuLayers,
  },
  {
    id: 'globalbiz',
    src: baseUrl + "images/home/c4.jpg",
    alt: 'GlobalBiz search optimization and analytics',
    label: 'GlobalBiz',
    category: 'SEO Optimization',
    metric: '+140% Organic Traffic',
    summary: 'Built technical SEO foundations and content architecture that expanded their global search visibility.',
    Icon: LuGlobe,
  },
  {
    id: 'innovatehub',
    src: baseUrl + "images/home/c5.png",
    alt: 'InnovateHub conversion rate optimization',
    label: 'InnovateHub',
    category: 'Conversion Optimization',
    metric: '2.4x Qualified Leads',
    summary: 'Redesigned key landing journeys with data-backed messaging and frictionless lead capture.',
    Icon: LuHexagon,
  },
  {
    id: 'cloudscale',
    src: baseUrl + "images/home/c6.jpg",
    alt: 'CloudScale custom plugin and integration engineering',
    label: 'CloudScale',
    category: 'Custom Integrations',
    metric: '99.9% Platform Uptime',
    summary: 'Developed custom integrations and automated workflows connecting their CRM and storefront.',
    Icon: LuZap,
  },
  {
    id: 'veloce-web',
    src: baseUrl + "images/home/c7.jpg",
    alt: 'Veloce speed optimization performance dashboard',
    label: 'Veloce Media',
    category: 'Speed Optimization',
    metric: '98/100 Core Web Vitals',
    summary: 'Eliminated render bottlenecks and optimized media delivery for near-instant page loads.',
    Icon: LuTrendingUp,
  },
  {
    id: 'studio-nova',
    src: baseUrl + "images/home/c8.jpg",
    alt: 'Studio Nova digital product partnership',
    label: 'Studio Nova',
    category: 'Dedicated Partnership',
    metric: '4.9/5 Client Satisfaction',
    summary: 'Ongoing design, engineering, and product support helping their team ship releases every sprint.',
    Icon: LuHandshake,
  },
]

export default function HomeClientsSpiral() {
  const sectionRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const reduceMotion = useReducedMotion()
  const shortScreen = useSyncExternalStore(subscribeViewport, () => shortViewport.matches)
  const stickyScroll = !reduceMotion && !shortScreen
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })

  const handleActiveChange = useCallback((index) => {
    setActiveIndex(index)
  }, [])

  const handleSelectItem = useCallback(
    (index) => {
      setActiveIndex(index)
      if (!stickyScroll || !sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      const sectionTop = window.scrollY + rect.top
      const scrollableDistance = sectionRef.current.offsetHeight - window.innerHeight
      if (scrollableDistance <= 0) return
      const fraction = index / Math.max(clientShowcaseItems.length - 1, 1)
      const targetProgress = 0.04 + fraction * 0.92
      window.scrollTo({
        top: sectionTop + targetProgress * scrollableDistance,
        behavior: 'smooth',
      })
    },
    [stickyScroll]
  )

  const activeClient = clientShowcaseItems[activeIndex] ?? clientShowcaseItems[0]
  const ActiveIcon = activeClient.Icon
  const progressPercent = ((activeIndex + 1) / clientShowcaseItems.length) * 100

  return (
    <section
      ref={sectionRef}
      aria-labelledby="home-clients-spiral-heading"
      className={stickyScroll ? 'h-[440svh]' : ''}
    >
      <div
        className={`about-section-background home-section-spacing relative isolate flex items-center overflow-hidden border-t border-white/70 text-[#102764] ${
          stickyScroll ? 'sticky top-0 min-h-svh' : ''
        }`}
      >
        <SectionCornerCircles corners={['top-left', 'bottom-right']} />

        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-12">
          <div className="min-w-0">
            <SectionReveal as="header" amount={.35} variants={headerContainer}>
              <motion.div variants={eyebrowReveal} className="flex items-center gap-3">
                <p className="type-label inline-flex shrink-0 items-center gap-2 rounded-full bg-white/75 px-4 py-1.5 text-blue-700 shadow-xs shadow-blue-200/50">
                  <LuHeart aria-hidden="true" className="size-4 fill-current" />
                  Client Showcase
                </p>
                <span
                  aria-hidden="true"
                  className="h-px max-w-28 flex-1 bg-linear-to-r from-blue-400/80 to-transparent"
                />
              </motion.div>

              <motion.h2 id="home-clients-spiral-heading" variants={headingReveal} className="type-section mt-3">
                Brands Growing With <span className="text-blue-600">WebOptics</span>
              </motion.h2>

              <motion.p variants={subheadingReveal} className="type-lead mt-3 max-w-[46ch]">
                Scroll through our interactive 3D spiral of client work across web design,
                e-commerce, SEO, and custom engineering.
              </motion.p>
            </SectionReveal>

            <SectionReveal variants={reveal} custom={{ y: 18, delay: 0.1 }} className="mt-6">
              <div className="relative overflow-hidden rounded-3xl border border-white/85 bg-white/75 p-5 shadow-lg shadow-blue-200/60 backdrop-blur-sm sm:p-6">
                <div className="flex items-center justify-between gap-3 border-b border-blue-100 pb-3">
                  <span className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
                    Active Client Spotlight
                  </span>
                  <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-blue-700">
                    {String(activeIndex + 1).padStart(2, '0')} / {String(clientShowcaseItems.length).padStart(2, '0')}
                  </span>
                </div>

                <div
                  aria-hidden="true"
                  className="mt-3 h-1 w-full overflow-hidden rounded-full bg-blue-100/80"
                >
                  <div
                    className="h-full rounded-full bg-linear-to-r from-blue-600 to-blue-400 transition-[width] duration-300 ease-out motion-reduce:transition-none"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                <div className="mt-4 min-h-[126px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeClient.id}
                      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-blue-100 text-blue-700">
                            <ActiveIcon aria-hidden="true" className="size-5" />
                          </span>
                          <div>
                            <h3 className="type-card-title text-[#102764]">{activeClient.label}</h3>
                            <p className="text-xs font-medium text-[#465b84]">{activeClient.category}</p>
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white shadow-xs shadow-blue-400/50">
                          <LuTrendingUp aria-hidden="true" className="size-3.5" />
                          {activeClient.metric}
                        </span>
                      </div>

                      <p className="mt-3.5 text-sm leading-relaxed text-[#465b84]">
                        {activeClient.summary}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </SectionReveal>

            <SectionReveal
              variants={reveal}
              custom={{ y: 16, delay: 0.18 }}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <Link
                to="/projects"
                className="action-motion type-action inline-flex min-h-11 items-center gap-2 primary-button px-5 shadow-md shadow-blue-300/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
              >
                Explore Client Work
                <LuArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </SectionReveal>
          </div>

          <SectionReveal variants={reveal} custom={{ x: 20, y: 0, delay: 0.1 }} className="min-w-0">
            <div className="hero-surface relative isolate h-[460px] overflow-hidden rounded-[2rem] border border-blue-300/30 shadow-2xl shadow-blue-950/25 sm:h-[540px] lg:h-[min(600px,78svh)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/20 blur-3xl sm:size-96"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-20 bg-linear-to-b from-[#080e22]/90 via-[#080e22]/35 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-linear-to-t from-[#080e22]/95 via-[#080e22]/45 to-transparent"
              />

              <div className="pointer-events-none absolute top-4 left-4 z-30 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0a1736]/75 px-3.5 py-1.5 text-xs font-medium text-blue-100 backdrop-blur-md">
                <span aria-hidden="true" className="size-2 rounded-full bg-blue-400 motion-safe:animate-pulse" />
                Interactive 3D Helix
              </div>

              <InfiniteSpiral
                items={clientShowcaseItems}
                animationMode="all"
                scrollProgress={stickyScroll ? scrollYProgress : undefined}
                speed={0.55}
                radius={175}
                cardWidth={132}
                cardHeight={132}
                verticalSpacing={64}
                perspective={1000}
                cardRadius={14}
                centerScale={1.24}
                edgeFade={0.32}
                edgeBlur={5}
                cardsPerTurn={7}
                pauseOnHover
                showLabel
                onActiveChange={handleActiveChange}
                onSelect={handleSelectItem}
              />

              <div className="pointer-events-none absolute inset-x-0 bottom-4 z-30 flex justify-center px-4">
                <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0a1736]/80 px-4 py-1.5 text-xs font-medium text-blue-100/90 backdrop-blur-md">
                  <LuMoveVertical aria-hidden="true" className="size-3.5 text-blue-300" />
                  {stickyScroll ? 'Scroll or drag · Hover to pause' : 'Drag vertically · Hover to pause'}
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}

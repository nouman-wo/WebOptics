import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  LuArrowUpRight,
  LuChartNoAxesCombined,
  LuHeadphones,
  LuLightbulb,
  LuRocket,
  LuShieldCheck,
  LuUsers,
} from 'react-icons/lu'
import SectionReveal from './SectionReveal.jsx'
import {
  eyebrowReveal,
  headerContainer,
  headingReveal,
  sectionReveal as reveal,
  subheadingReveal,
} from './sectionReveal.js'

const baseUrl = import.meta.env.BASE_URL

const reasons = [
  {
    number: '01',
    title: 'On-Time Delivery',
    description:
      'We structure every project around clear weekly milestones, transparent timelines, and dependable progress updates so your website or application launches smoothly on schedule.',
    image: `${baseUrl}images/home/On-Time Delivery.png`,
    imageAlt: 'Fast project launch and milestone delivery',
    Icon: LuRocket,
  },
  {
    number: '02',
    title: 'High Quality Code',
    description:
      'Our engineers write clean, modular, and security-first code designed for fast page loads, rock-solid reliability, and effortless scaling as your business and traffic grow.',
    image: `${baseUrl}images/home/High-Quality Code Security.png`,
    imageAlt: 'Clean modern web development architecture',
    Icon: LuShieldCheck,
  },
  {
    number: '03',
    title: 'Expert Team',
    description:
      'Work directly with senior full-stack developers, UI/UX designers, and strategists who collaborate seamlessly as a dedicated extension of your own internal team.',
    image: `${baseUrl}images/home/Collaborative Developer Team Workspace.png`,
    imageAlt: 'WebOptics specialists collaborating together',
    Icon: LuUsers,
  },
  {
    number: '04',
    title: 'Ongoing Support',
    description:
      'Our partnership continues well beyond launch with proactive maintenance, timely security updates, performance tuning, and responsive support whenever your site needs care.',
    image: `${baseUrl}images/home/24_7 Customer Support Center.png`,
    imageAlt: 'Ongoing performance monitoring and website support',
    Icon: LuHeadphones,
  },
  {
    number: '05',
    title: 'Innovative Solutions',
    description:
      'We craft custom digital products, tailored interfaces, and automated workflows built specifically around your unique business challenges instead of one-size-fits-all templates.',
    image: `${baseUrl}images/home/Bright Innovation Tech Workspace.png`,
    imageAlt: 'Innovative web design and user experience',
    Icon: LuLightbulb,
  },
  {
    number: '06',
    title: 'Client Success',
    description:
      'Every design choice and technical decision is guided by measurable business outcomes — stronger engagement, smoother customer journeys, and higher long-term conversions.',
    image: `${baseUrl}images/home/Client Success Partnership Growth.png`,
    imageAlt: 'Conversion optimization and measurable client growth',
    Icon: LuChartNoAxesCombined,
  },
]

const smoothEase = [0.22, 1, 0.36, 1]
const slowRiseEase = [0.16, 1, 0.3, 1]

export default function HomeWhyChooseUs() {
  const [activeIndex, setActiveIndex] = useState(null)
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="approach"
      aria-labelledby="home-why-heading"
      className="home-section-spacing relative isolate overflow-x-clip bg-white text-[#102764]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-6 -z-10 h-20 w-28 bg-[radial-gradient(circle,#9dc2ff_1.5px,transparent_2px)] bg-size-[16px_16px]"
      />

      <div className="mx-auto max-w-7xl">
        <SectionReveal
          as="header"
          amount={0.35}
          variants={headerContainer}
          className="grid gap-6 pb-10 lg:grid-cols-[1.15fr_.85fr] lg:items-end lg:gap-12 lg:pb-12"
        >
          <div>
            <motion.p
              variants={eyebrowReveal}
              className="type-label inline-flex items-center gap-2 rounded-full border border-blue-200/70 bg-blue-50/90 px-4 py-1.5 text-blue-700"
            >
              <span aria-hidden="true" className="size-2 rounded-full bg-blue-600" />
              Why Choose Us
            </motion.p>
            <motion.h2 id="home-why-heading" variants={headingReveal} className="type-section mt-3">
              Why Choose <span className="text-blue-600">WebOptics?</span>
            </motion.h2>
          </div>

          <motion.p variants={subheadingReveal} className="type-lead max-w-[44ch] lg:justify-self-end">
            We go beyond coding — pairing thoughtful design with rock-solid engineering so you never
            have to choose between beautiful and fast.
          </motion.p>
        </SectionReveal>

        <ul
          className="border-t border-blue-300/65"
          onPointerLeave={() => setActiveIndex(null)}
        >
          {reasons.map((item, index) => {
            const isActive = activeIndex === index
            const Icon = item.Icon

            return (
              <motion.li
                key={item.number}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: index * 0.05, ease: smoothEase }}
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse') setActiveIndex(index)
                }}
                onFocus={() => setActiveIndex(index)}
                onBlur={() => setActiveIndex((current) => (current === index ? null : current))}
                onClick={() => setActiveIndex((current) => (current === index ? null : index))}
                tabIndex={0}
                className="group relative cursor-pointer border-b border-blue-300/65 outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-inset"
              >
                {/* Animated WebOptics blue highlight fill */}
                <motion.div
                  aria-hidden="true"
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    scaleY: isActive ? 1 : 0.96,
                  }}
                  transition={{ duration: 0.45, ease: smoothEase }}
                  className="pointer-events-none absolute inset-0 -z-10 origin-bottom bg-linear-to-r from-[#1551f5] via-[#123d9e] to-[#0d1f4f] shadow-[0_18px_42px_rgba(16,39,100,0.2)]"
                />

                <div
                  className={`relative grid items-center gap-4 px-4 py-7 transition-colors duration-350 sm:px-6 sm:py-8 lg:grid-cols-[2.5rem_minmax(0,0.92fr)_minmax(0,1.25fr)_17rem_auto] lg:gap-6 lg:px-7 lg:py-9 xl:grid-cols-[2.75rem_minmax(0,0.95fr)_minmax(0,1.25fr)_18.5rem_auto] ${
                    isActive ? 'text-white' : 'text-[#102764]'
                  }`}
                >
                  {/* Row Number */}
                  <span
                    className={`text-xs font-semibold tracking-[0.16em] tabular-nums transition-colors duration-300 sm:text-sm ${
                      isActive ? 'text-blue-200' : 'text-blue-700'
                    }`}
                  >
                    {item.number}
                  </span>

                  {/* Title */}
                  <div className="flex items-center gap-3.5">
                    <span
                      aria-hidden="true"
                      className={`grid size-10 shrink-0 place-items-center rounded-xl transition-all duration-300 lg:hidden ${
                        isActive
                          ? 'bg-white/15 text-white'
                          : 'bg-blue-100/80 text-blue-600'
                      }`}
                    >
                      <Icon className="size-5" />
                    </span>
                    <h3
                      className={`text-2xl leading-tight font-semibold tracking-tight transition-transform duration-400 ease-out sm:text-3xl lg:text-[2rem] ${
                        isActive ? 'translate-x-1.5 text-white' : 'text-[#102764]'
                      }`}
                    >
                      {item.title}
                    </h3>
                  </div>

                  {/* Description — crisp readable contrast, balanced ~3 lines */}
                  <p
                    className={`max-w-[52ch] text-[15px] leading-relaxed transition-colors duration-300 sm:text-base ${
                      isActive ? 'text-blue-50' : 'text-[#354c78]'
                    }`}
                  >
                    {item.description}
                  </p>

                  {/* Spacer for desktop rising preview image */}
                  <span aria-hidden="true" className="hidden lg:block" />

                  {/* Right Action Circle */}
                  <span
                    aria-hidden="true"
                    className={`hidden size-11 shrink-0 place-items-center rounded-full border transition-all duration-300 lg:grid ${
                      isActive
                        ? 'scale-105 border-blue-200/40 bg-white text-blue-700 shadow-lg shadow-blue-950/30'
                        : 'border-blue-300/80 bg-white/80 text-[#102764]'
                    }`}
                  >
                    <LuArrowUpRight
                      className={`size-5 transition-transform duration-300 ${
                        isActive ? 'translate-x-0.5 -translate-y-0.5' : ''
                      }`}
                    />
                  </span>
                </div>

                {/* Desktop preview image: anchored flush at the bottom border line with chamfered top-left corner & inset accent line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-[5.25rem] bottom-0 z-30 hidden h-52 w-68 overflow-hidden lg:block xl:right-[6rem] xl:h-56 xl:w-76"
                >
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={reduceMotion ? { opacity: 0 } : { y: '100%', opacity: 0.4 }}
                        animate={reduceMotion ? { opacity: 1 } : { y: '0%', opacity: 1 }}
                        exit={reduceMotion ? { opacity: 0 } : { y: '100%', opacity: 0 }}
                        transition={{ duration: 0.95, ease: slowRiseEase }}
                        style={{
                          clipPath: 'polygon(52px 0, 100% 0, 100% 100%, 0 100%, 0 52px)',
                        }}
                        className="relative size-full overflow-hidden bg-[#0d1f4f] shadow-[0_-14px_40px_rgba(8,18,52,0.38)]"
                      >
                        <motion.img
                          src={item.image}
                          alt={item.imageAlt}
                          loading="lazy"
                          decoding="async"
                          initial={reduceMotion ? false : { scale: 1.14 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 1.15, ease: slowRiseEase }}
                          className="size-full object-cover"
                        />
                        <svg
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 size-full"
                          preserveAspectRatio="none"
                        >
                          <path
                            d="M 66 0 L 12 54 L 12 300"
                            fill="none"
                            stroke="rgba(255, 255, 255, 0.92)"
                            strokeWidth="2"
                          />
                        </svg>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Mobile/tablet inline rising image preview on tap */}
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      animate={reduceMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.6, ease: slowRiseEase }}
                      className="overflow-hidden px-4 pb-5 sm:px-6 lg:hidden"
                    >
                      <motion.div
                        initial={reduceMotion ? false : { y: 40 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.75, ease: slowRiseEase }}
                        className="overflow-hidden rounded-2xl border border-white/60 shadow-lg shadow-blue-950/25"
                      >
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="h-44 w-full object-cover sm:h-52"
                        />
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            )
          })}
        </ul>

        <SectionReveal
          variants={reveal}
          className="mt-10 flex items-center justify-center gap-4 border-y border-blue-200/75 py-5 text-center sm:gap-6 lg:mt-12"
        >
          <span aria-hidden="true" className="hidden h-px w-16 bg-linear-to-l from-blue-400 to-transparent sm:block" />
          <p className="text-xl leading-tight font-semibold tracking-tight sm:text-3xl">
            Clarity in code, <span className="text-blue-700">brilliance in design.</span>
          </p>
          <span aria-hidden="true" className="hidden h-px w-16 bg-linear-to-r from-blue-400 to-transparent sm:block" />
        </SectionReveal>
      </div>
    </section>
  )
}

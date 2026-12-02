import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { LuArrowDown, LuArrowUpRight, LuPause, LuPlay } from 'react-icons/lu'
import HeroCursorTrail from './HeroCursorTrail.jsx'
import { ImpactStatItems } from './HomeImpact.jsx'

const slides = [
  {
    headline: ['Clarity in code.', 'Brilliance in design.'],
    description: 'We design and build websites, applications, and custom software that help your business grow.',
    accent: '#70bcff',
  },
  {
    headline: ['Built for people.', 'Ready to grow.'],
    description: 'We create digital experiences that are easy to use today and ready for what your business needs tomorrow.',
    accent: '#59d0ff',
    gradient: 'radial-gradient(ellipse at 83% 12%, #0b3f75 0%, transparent 62%), radial-gradient(ellipse at 12% 100%, #083054 0%, transparent 57%), #07172e',
  },
  {
    headline: ['Make work flow.', 'Build what matters.'],
    description: 'Connect your tools, simplify everyday work, and build software around the way your team operates.',
    accent: '#83aaff',
    gradient: 'radial-gradient(ellipse at 82% 16%, #163f85 0%, transparent 58%), radial-gradient(ellipse at 10% 100%, #092e58 0%, transparent 60%), #081329',
  },
]

const slideDuration = 5500
const ease = [.22, 1, .36, 1]
const wordDelay = (index) => .12 + index * .09
const solidWordDelay = (index) => wordDelay(index) + .42

const wordMotion = {
  hidden: { y: '.48em', clipPath: 'inset(100% -0.14em -0.32em -0.14em)' },
  visible: (index) => ({
    y: '0em',
    clipPath: 'inset(-0.2em -0.14em -0.32em -0.14em)',
    transition: { duration: .84, delay: wordDelay(index), ease },
    transitionEnd: { clipPath: 'none' },
  }),
}

const wordInkMotion = {
  hidden: { opacity: 0 },
  visible: (index) => ({ opacity: 1, transition: { duration: 0, delay: solidWordDelay(index) } }),
  interactive: { opacity: 1, transition: { duration: .18 } },
  settled: { opacity: 1, transition: { duration: .18 } },
}

const wordParticleMotion = {
  hidden: { opacity: 1 },
  visible: (index) => ({ opacity: 0, transition: { duration: 0, delay: solidWordDelay(index) } }),
  interactive: { opacity: 1, transition: { duration: .16 } },
  settled: { opacity: 0, transition: { duration: .22 } },
}

const detailMotion = {
  hidden: { opacity: 0, y: 15 },
  visible: (delay) => ({ opacity: 1, y: 0, transition: { duration: .75, delay, ease } }),
}

const buttonClass = 'action-motion action-highlight inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-200 sm:px-6'

function HeroSlideTitle({ headline, animateWords }) {
  const [particleState, setParticleState] = useState(undefined)
  const particleAnimation = animateWords ? particleState : undefined

  function moveParticleMask(event) {
    if (!animateWords || event.pointerType !== 'mouse') return

    const words = [...event.currentTarget.querySelectorAll('.hero-word')]
    const wordBounds = words.map((word) => word.getBoundingClientRect())
    words.forEach((word, index) => {
      const { left, top } = wordBounds[index]
      word.style.setProperty('--particle-x', `${event.clientX - left}px`)
      word.style.setProperty('--particle-y', `${event.clientY - top}px`)
    })
    setParticleState('interactive')
  }

  return (
    <span
      className="block w-fit max-w-full"
      data-particle-hover={particleAnimation === 'interactive' ? '' : undefined}
      onPointerMove={moveParticleMask}
      onPointerLeave={() => setParticleState((state) => state === 'interactive' ? 'settled' : state)}
    >
      {headline.map((line, lineIndex) => (
        <span key={line} className={lineIndex === 1 ? 'hero-headline-accent block' : 'block'}>
          {line.split(' ').map((word, wordIndex) => {
            const order = lineIndex * 3 + wordIndex
            return (
              <span key={word} className="hero-word-mask">
                <motion.span
                  initial={animateWords ? 'hidden' : false}
                  animate="visible"
                  custom={order}
                  variants={wordMotion}
                  className="hero-word relative block"
                >
                  <motion.span variants={wordInkMotion} animate={particleAnimation} custom={order} className="hero-word-ink block">{word}</motion.span>
                  <motion.span variants={wordParticleMotion} animate={particleAnimation} custom={order} className="hero-word-particles absolute inset-0">{word}</motion.span>
                </motion.span>
              </span>
            )
          })}
        </span>
      ))}
    </span>
  )
}

export default function HomeHero() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [rotation, setRotation] = useState(null)
  const reduceMotion = useReducedMotion()
  const entrance = { initial: reduceMotion ? false : 'hidden', animate: 'visible' }
  const isPlaying = rotation ?? !reduceMotion

  useEffect(() => {
    if (!isPlaying) return

    const timeout = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % slides.length)
    }, slideDuration)

    return () => window.clearTimeout(timeout)
  }, [activeIndex, isPlaying])

  return (
    <section
      aria-labelledby="home-heading"
      className="hero-surface relative isolate flex min-h-svh flex-col justify-center overflow-hidden px-5 pt-32 pb-9 text-white sm:px-8 sm:pt-40 sm:pb-12 lg:px-[4.25%]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {slides.slice(1).map(({ gradient }, index) => (
          <motion.div
            key={gradient}
            initial={false}
            animate={{ opacity: activeIndex === index + 1 ? 1 : 0 }}
            transition={{ duration: reduceMotion ? 0 : .85, ease }}
            className="absolute inset-0"
            style={{ background: gradient }}
          />
        ))}
      </div>
      <HeroCursorTrail />

      <div className="relative z-10 mx-auto w-full max-w-[100rem]">
        <h1 id="home-heading" className="hero-headline grid">
          <span className="sr-only">{slides[activeIndex].headline.join(' ')}</span>
          {slides.map(({ headline, accent }, index) => {
            const active = index === activeIndex
            return (
              <motion.span
                key={headline[0]}
                aria-hidden="true"
                initial={false}
                animate={{ opacity: active ? 1 : 0 }}
                transition={{ duration: reduceMotion ? 0 : .3 }}
                className={`col-start-1 row-start-1 w-fit max-w-full ${active ? '' : 'pointer-events-none'}`}
                style={{ '--hero-text-accent': accent }}
              >
                <HeroSlideTitle key={String(active)} headline={headline} animateWords={active && !reduceMotion} />
              </motion.span>
            )
          })}
        </h1>

        <motion.div {...entrance} variants={detailMotion} custom={.7} className="mt-6 flex flex-col gap-6 lg:mt-9 lg:flex-row lg:items-end lg:justify-between">
          <div className="grid max-w-[42ch] text-base leading-relaxed text-slate-300 sm:text-lg">
            {slides.map(({ description }, index) => (
              <motion.p
                key={description}
                aria-hidden={activeIndex !== index}
                initial={false}
                animate={{ opacity: activeIndex === index ? 1 : 0, y: activeIndex === index || reduceMotion ? 0 : 6 }}
                transition={{ duration: reduceMotion ? 0 : .4, ease }}
                className="col-start-1 row-start-1"
              >
                {description}
              </motion.p>
            ))}
          </div>
          <div className="flex flex-wrap gap-2.5 sm:gap-3">
            <Link to="/services" className={`${buttonClass} bg-[#cfdeff] text-[#0b1430] hover:bg-white`}>
              Explore our services <LuArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
            <Link to="/projects" className={`${buttonClass} border border-white/25 text-white hover:border-white/60 hover:bg-white/8`}>
              View projects <LuArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </motion.div>

        <motion.div {...entrance} variants={detailMotion} custom={.92} className="mt-9 flex flex-wrap items-end justify-between gap-3 border-t border-white/15 pt-5 sm:mt-12 sm:pt-6">
          <dl className="flex flex-wrap gap-x-5 gap-y-2 sm:gap-x-10">
            <ImpactStatItems limit={2} renderStat={({ value, label }) => (
              <div key={label} className="flex flex-col gap-1">
                <dt className="text-xs leading-tight text-slate-300 sm:text-sm">{label}</dt>
                <dd className="order-first text-xl leading-none font-semibold tracking-tight tabular-nums sm:text-2xl">{value}</dd>
              </div>
            )} />
          </dl>
          <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-4">
            <div role="group" aria-label="Hero slides" className="flex items-center gap-0.5 rounded-full border border-white/15 px-1 sm:gap-1">
              <button
                type="button"
                aria-label={isPlaying ? 'Pause automatic slides' : 'Play automatic slides'}
                onClick={() => setRotation(!isPlaying)}
                className="grid size-8 cursor-pointer place-items-center rounded-full text-sky-100 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-sky-200 sm:size-10"
              >
                {isPlaying ? <LuPause aria-hidden="true" className="size-3.5" /> : <LuPlay aria-hidden="true" className="size-3.5" />}
              </button>
              {slides.map(({ headline }, index) => (
                <button
                  key={headline[0]}
                  type="button"
                  aria-label={`Show slide ${index + 1}: ${headline[0]}`}
                  aria-current={index === activeIndex ? 'true' : undefined}
                  onClick={() => {
                    setActiveIndex(index)
                    setRotation(false)
                  }}
                  className="group grid size-6 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-sky-200 sm:size-7"
                >
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-white/35 motion-safe:transition-[width,background-color] group-hover:bg-white/70 group-aria-[current=true]:w-3.5 group-aria-[current=true]:bg-[#a9c3ff]" />
                </button>
              ))}
            </div>
            <Link
              to="/#services"
              aria-label="Scroll to homepage services"
              className="action-motion grid size-10 shrink-0 place-items-center rounded-full border border-white/25 text-sky-100 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-200 sm:size-12"
            >
              <LuArrowDown aria-hidden="true" className="size-5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

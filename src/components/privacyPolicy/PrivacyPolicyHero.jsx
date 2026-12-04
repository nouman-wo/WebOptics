import { motion, useReducedMotion } from 'framer-motion'
import { LuLock, LuShieldCheck, LuUserCheck } from 'react-icons/lu'

const headlineWords = [
  { text: 'Your', accent: false },
  { text: 'privacy,', accent: false },
  { text: 'protected', accent: true },
  { text: 'with', accent: true },
  { text: 'clarity.', accent: true },
]

const trustHighlights = [
  {
    label: 'Zero Data Selling',
    detail: 'We never sell or rent your personal data',
    Icon: LuShieldCheck,
  },
  {
    label: 'Encrypted Transit',
    detail: 'Modern HTTPS & secure handling end-to-end',
    Icon: LuLock,
  },
  {
    label: 'Full Control',
    detail: 'Request access, updates, or deletion anytime',
    Icon: LuUserCheck,
  },
]

const smoothEase = [0.22, 1, 0.36, 1]

const wordContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.075, delayChildren: 0.14 },
  },
}

const wordReveal = {
  hidden: { opacity: 0, y: '105%', filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: '0%',
    filter: 'blur(0px)',
    transition: { duration: 0.78, ease: smoothEase },
  },
}

export default function PrivacyPolicyHero() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="privacy-hero-heading"
      className="hero-surface relative isolate overflow-hidden px-5 pt-28 pb-16 text-white sm:px-8 sm:pt-36 sm:pb-20 lg:px-[4.25%] lg:pt-40 lg:pb-24"
    >
      <motion.div
        aria-hidden="true"
        animate={reduceMotion ? undefined : { scale: [1, 1.08, 1], opacity: [0.3, 0.46, 0.3] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/25 blur-3xl sm:size-[30rem]"
      />

      <div className="mx-auto max-w-5xl text-center">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.65, ease: smoothEase }}
          className="flex items-center justify-center gap-3"
        >
          <span aria-hidden="true" className="h-px w-10 bg-linear-to-l from-blue-400/70 to-transparent sm:w-20" />
          <p className="type-label inline-flex items-center gap-2 rounded-full border border-blue-300/25 bg-blue-400/12 px-4 py-2 text-blue-200 backdrop-blur-sm">
            <LuShieldCheck aria-hidden="true" className="size-4 text-blue-300" />
            Privacy Policy · Updated Dec 2026
          </p>
          <span aria-hidden="true" className="h-px w-10 bg-linear-to-r from-blue-400/70 to-transparent sm:w-20" />
        </motion.div>

        <motion.h1
          id="privacy-hero-heading"
          initial={reduceMotion ? false : 'hidden'}
          animate="visible"
          variants={wordContainer}
          className="mx-auto mt-6 max-w-4xl text-[clamp(2.4rem,5.4vw,4.5rem)] leading-[1.06] font-semibold tracking-tight text-balance"
        >
          {headlineWords.map(({ text, accent }, index) => (
            <span
              key={`${text}-${index}`}
              className="mr-[0.24em] inline-block overflow-hidden py-[0.06em] align-bottom last:mr-0"
            >
              <motion.span
                variants={reduceMotion ? undefined : wordReveal}
                className={`inline-block ${
                  accent
                    ? 'bg-linear-to-r from-[#e5ecff] via-[#a9c8ff] to-[#6ca0ff] bg-clip-text text-transparent'
                    : ''
                }`}
              >
                {text}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 18, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.75, delay: 0.46, ease: smoothEase }}
          className="mx-auto mt-5 max-w-[56ch] text-base leading-relaxed text-blue-100/80 text-pretty sm:text-lg"
        >
          We believe privacy terms should be as clear as our code. Here’s exactly what
          information WebOptics collects, why we need it, and how we keep it safe.
        </motion.p>

        <ul className="mx-auto mt-10 grid max-w-4xl gap-3.5 text-left sm:grid-cols-3 lg:mt-12 lg:gap-5">
          {trustHighlights.map(({ label, detail, Icon }, index) => (
            <motion.li
              key={label}
              initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.96, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.65, delay: 0.54 + index * 0.1, ease: smoothEase }}
              className="flex items-center gap-3.5 rounded-2xl border border-white/14 bg-white/6 px-4 py-3.5 backdrop-blur-md transition-colors duration-300 hover:border-blue-300/40 hover:bg-white/10"
            >
              <span
                aria-hidden="true"
                className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-500/20 text-blue-200 ring-1 ring-blue-300/25"
              >
                <Icon className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white">{label}</p>
                <p className="text-xs text-blue-100/75">{detail}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}

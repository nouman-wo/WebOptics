import { motion, useReducedMotion } from 'framer-motion'
import { LuLifeBuoy, LuShieldCheck, LuWrench, LuZap } from 'react-icons/lu'

const supportPillars = [
  {
    title: 'Bug & Emergency Fixes',
    description:
      'Broken layouts, plugin conflicts, checkout errors, or sudden downtime — we diagnose fast and restore stability cleanly.',
    tag: 'Priority triage',
    Icon: LuWrench,
  },
  {
    title: 'Updates & Security Care',
    description:
      'Safe WordPress core, theme, and plugin updates backed by verified restore points and proactive security hardening.',
    tag: 'Zero-stress maintenance',
    Icon: LuShieldCheck,
  },
  {
    title: 'Speed & Ongoing Improvements',
    description:
      'Core Web Vitals optimization, UX refinements, and incremental feature updates so your website keeps getting better.',
    tag: 'Continuous growth',
    Icon: LuZap,
  },
]

const smoothEase = [0.22, 1, 0.36, 1]

export default function SupportPillars() {
  const reduceMotion = useReducedMotion()

  return (
    <div>
      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: 18, filter: 'blur(6px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: smoothEase }}
        className="mx-auto max-w-2xl text-center"
      >
        <p className="type-label inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-blue-700 shadow-xs shadow-blue-200/50">
          <LuLifeBuoy aria-hidden="true" className="size-4" />
          How We Help
        </p>
        <h2 className="type-section mt-3">
          Support Built Around <span className="text-blue-600">Reliability</span>
        </h2>
        <p className="type-lead mx-auto mt-3 max-w-[46ch]">
          Clear communication, safe updates, and fast engineering turnaround — without the
          runaround.
        </p>
      </motion.header>

      <ul className="mt-8 grid gap-4 md:grid-cols-3 lg:gap-6">
        {supportPillars.map(({ title, description, tag, Icon }, index) => (
          <motion.li
            key={title}
            initial={reduceMotion ? false : { opacity: 0, y: 22, filter: 'blur(4px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: index * 0.09, ease: smoothEase }}
            className="flex flex-col rounded-3xl border border-white/85 bg-white/80 p-6 shadow-lg shadow-blue-200/50 backdrop-blur-md transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-blue-300/70 hover:shadow-xl hover:shadow-blue-200/70"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                aria-hidden="true"
                className="feature-card-icon grid size-12 place-items-center rounded-2xl bg-blue-100 text-blue-700"
              >
                <Icon className="size-6" />
              </span>
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                {tag}
              </span>
            </div>
            <h3 className="type-card-title mt-5 text-[#102764]">{title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#465b84] sm:text-[15px]">
              {description}
            </p>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}

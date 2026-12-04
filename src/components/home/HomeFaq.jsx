import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { LuArrowRight, LuHeadphones, LuPlus } from 'react-icons/lu'
import SectionReveal from './SectionReveal.jsx'
import { eyebrowReveal, headerContainer, headingReveal, subheadingReveal } from './sectionReveal.js'

const faqs = [
  {
    number: '01',
    question: 'What services does WebOptics offer?',
    answer:
      'We offer web design & UX, custom web development, e-commerce solutions, technical SEO, WordPress speed optimization, custom plugin development, and ongoing website maintenance & support.',
  },
  {
    number: '02',
    question: 'How long does it take to complete a project?',
    answer:
      'Timelines depend on the scope, features, and feedback needed. Before work begins, we agree on clear weekly milestones and a realistic delivery schedule so you always know what comes next.',
  },
  {
    number: '03',
    question: 'What is your pricing model?',
    answer:
      'We scope and quote each project based on your specific goals and requirements. Every proposal clearly outlines deliverables, costs, timelines, and payment milestones with zero hidden fees.',
  },
  {
    number: '04',
    question: 'Do you provide ongoing support after launch?',
    answer:
      'Yes. We help with proactive updates, security backups, performance tuning, and quick fixes long after launch — whether you need one-off help or a dedicated monthly care plan.',
  },
  {
    number: '05',
    question: 'Can I request a custom solution?',
    answer:
      'Absolutely. Tell us what you’re trying to achieve and how your team works today, and we’ll help design and engineer a tailored website, store, or custom workflow built around your business.',
  },
]

const smoothEase = [0.22, 1, 0.36, 1]

export default function HomeFaq() {
  const [openIndex, setOpenIndex] = useState(0)
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="faq"
      tabIndex={-1}
      aria-labelledby="home-faq-heading"
      className="home-section-spacing relative isolate overflow-hidden bg-white text-[#102764]"
    >
      <span aria-hidden="true" className="pointer-events-none absolute top-10 left-6 -z-10 h-20 w-28 bg-[radial-gradient(circle,#9dc2ff_1.5px,transparent_2px)] bg-size-[16px_16px]" />

      <div className="mx-auto max-w-7xl">
        <SectionReveal
          as="header"
          amount={0.35}
          variants={headerContainer}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.div variants={eyebrowReveal} className="flex items-center justify-center gap-3">
            <span aria-hidden="true" className="h-px w-12 bg-linear-to-l from-blue-400 to-transparent sm:w-20" />
            <p className="type-label inline-flex shrink-0 items-center gap-2 rounded-full border border-blue-200/70 bg-blue-50/90 px-4 py-1.5 text-blue-700">
              <span aria-hidden="true" className="size-2 rounded-full bg-blue-600" />
              FAQs
            </p>
            <span aria-hidden="true" className="h-px w-12 bg-linear-to-r from-blue-400 to-transparent sm:w-20" />
          </motion.div>

          <motion.h2 id="home-faq-heading" variants={headingReveal} className="type-section mt-3">
            Frequently Asked <span className="text-blue-600">Questions</span>
          </motion.h2>

          <motion.p variants={subheadingReveal} className="type-lead mx-auto mt-3 max-w-xl">
            Find answers to common questions about our services, timelines, and how we work.
          </motion.p>
        </SectionReveal>

        {/* Full-Width Animated FAQ Accordion */}
        <div className="mt-10 space-y-3.5">
          {faqs.map(({ number, question, answer }, index) => {
            const isOpen = openIndex === index

            return (
              <motion.div
                key={question}
                initial={reduceMotion ? false : { opacity: 0, y: 18, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.06, ease: smoothEase }}
                className={`overflow-hidden rounded-2xl border backdrop-blur-md transition-[border-color,background-color,box-shadow] duration-300 ${
                  isOpen
                    ? 'border-blue-300/90 bg-white/95 shadow-lg shadow-blue-200/65'
                    : 'border-white/85 bg-white/75 shadow-sm shadow-blue-200/40 hover:border-blue-200 hover:bg-white/90'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  className="group flex w-full cursor-pointer items-center gap-4 px-5 py-4.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:px-7 sm:py-5"
                >
                  <span
                    aria-hidden="true"
                    className={`grid size-9 shrink-0 place-items-center rounded-xl text-xs font-semibold tabular-nums transition-all duration-300 ${
                      isOpen
                        ? 'bg-linear-to-br from-[#1551f5] to-[#1b347d] text-white shadow-sm shadow-blue-400/40'
                        : 'bg-blue-100/80 text-blue-700 group-hover:bg-blue-200/70'
                    }`}
                  >
                    {number}
                  </span>

                  <span className="flex-1 text-base font-semibold tracking-tight text-[#102764] sm:text-lg">
                    {question}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-blue-200 bg-white text-blue-700 group-hover:border-blue-400'
                    }`}
                  >
                    <LuPlus
                      className={`size-4.5 transition-transform duration-300 ease-out ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      animate={reduceMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.36, ease: smoothEase }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-blue-100/80 px-5 pt-4 pb-5 sm:pr-16 sm:pl-[5.25rem]">
                        <p className="text-sm leading-relaxed text-[#465b84] sm:text-base">
                          {answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>

        {/* Full-Width Animated CTA Bar */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 22, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: smoothEase }}
          className="hero-surface relative isolate mt-8 overflow-hidden rounded-3xl border border-blue-300/25 px-6 py-6 text-white shadow-xl shadow-blue-950/20 sm:px-8 sm:py-7 lg:mt-10 lg:px-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 right-10 -z-10 size-56 rounded-full bg-blue-500/25 blur-3xl"
          />

          <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="grid size-12 shrink-0 place-items-center rounded-2xl bg-blue-500/20 text-blue-200 ring-1 ring-blue-300/30 sm:size-14"
              >
                <LuHeadphones className="size-6 sm:size-7" />
              </span>
              <div>
                <h3 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                  Still have questions?
                </h3>
                <p className="mt-1 text-sm text-blue-100/80 sm:text-base">
                  Tell us what you’re working on — our team is happy to guide you through the next step.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 md:shrink-0">
              <Link
                to="/contact"
                className="action-motion type-action inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-6 text-[#102764] shadow-md shadow-blue-950/25 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-200"
              >
                Contact Us
                <LuArrowRight aria-hidden="true" className="size-4 text-blue-600" />
              </Link>
              <Link
                to="/support"
                className="action-motion type-action inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 bg-white/8 px-5 text-white hover:border-white/50 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-200"
              >
                Visit Support
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

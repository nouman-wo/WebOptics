import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { LuChevronDown } from 'react-icons/lu'

const supportFaqs = [
  {
    question: 'How fast does WebOptics respond to support requests?',
    answer:
      'Standard support requests receive a response within 1 business day. Urgent production issues (such as site downtime or checkout blockers) are triaged within 2 hours.',
  },
  {
    question: 'Do I need an ongoing retainer to request support?',
    answer:
      'No — existing and new clients can submit one-off fix requests anytime. If you need regular updates, backups, and monthly improvements, we also offer flexible maintenance care plans.',
  },
  {
    question: 'Do you take backups before applying updates or fixes?',
    answer:
      'Yes. Before making code, theme, or plugin changes, we take a full site and database backup and test updates safely so your live experience stays protected.',
  },
  {
    question: 'What information helps you resolve my issue faster?',
    answer:
      'Sharing the affected page URL, a short description of what happened, and which browser or device you were using lets our engineers reproduce and fix the issue right away.',
  },
]

const smoothEase = [0.22, 1, 0.36, 1]

export default function SupportFaqs() {
  const reduceMotion = useReducedMotion()
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <div className="mx-auto max-w-4xl">
      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: 18, filter: 'blur(6px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: smoothEase }}
        className="text-center"
      >
        <h2 className="type-section">
          Support <span className="text-blue-600">FAQs</span>
        </h2>
        <p className="type-lead mx-auto mt-3 max-w-[44ch]">
          Quick answers about response times, backups, and ongoing website care.
        </p>
      </motion.header>

      <div className="mt-8 space-y-3">
        {supportFaqs.map(({ question, answer }, index) => {
          const isOpen = openFaq === index
          return (
            <motion.div
              key={question}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.06, ease: smoothEase }}
              className="overflow-hidden rounded-2xl border border-white/85 bg-white/80 shadow-lg shadow-blue-200/50 backdrop-blur-md"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(isOpen ? -1 : index)}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-[#102764] transition-colors hover:bg-blue-50/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <span>{question}</span>
                <LuChevronDown
                  aria-hidden="true"
                  className={`size-5 shrink-0 text-blue-600 transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                    animate={reduceMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                    transition={{ duration: 0.32, ease: smoothEase }}
                    className="overflow-hidden"
                  >
                    <p className="border-t border-blue-100/80 px-5 py-4 text-sm leading-relaxed text-[#465b84] sm:text-[15px]">
                      {answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

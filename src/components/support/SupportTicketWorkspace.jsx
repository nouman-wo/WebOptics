import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  LuArrowUpRight,
  LuCircleCheck,
  LuMail,
  LuPhone,
  LuRotateCcw,
  LuSend,
} from 'react-icons/lu'
import { FaWhatsapp } from 'react-icons/fa'

const priorityLevels = [
  { id: 'standard', label: 'Standard', hint: 'Within 24h' },
  { id: 'urgent', label: 'Urgent', hint: '< 2 hours' },
]

const issueCategories = [
  'Bug / Technical Issue',
  'WordPress / Plugin Update',
  'Speed & Performance',
  'Design / Content Change',
  'Hosting / Domain / SSL',
  'General Question',
]

const initialTicket = {
  name: '',
  email: '',
  website: '',
  category: issueCategories[0],
  details: '',
}

const smoothEase = [0.22, 1, 0.36, 1]

const formStagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.08 },
  },
}

const fieldReveal = {
  hidden: { opacity: 0, y: 16, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.55, ease: smoothEase },
  },
}

const inputClass =
  'mt-1.5 w-full rounded-xl border border-blue-200/80 bg-white/90 px-4 py-3 text-sm text-[#102764] placeholder:text-[#7c90b4] shadow-xs transition-[border-color,box-shadow,background-color] duration-200 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-500/15 focus:outline-none'

export default function SupportTicketWorkspace() {
  const reduceMotion = useReducedMotion()
  const [priority, setPriority] = useState('standard')
  const [ticket, setTicket] = useState(initialTicket)
  const [submitting, setSubmitting] = useState(false)
  const [submittedTicket, setSubmittedTicket] = useState(null)

  function updateField(event) {
    const { name, value } = event.target
    setTicket((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (submitting) return
    setSubmitting(true)

    const referenceNumber = `WO-${Math.floor(1000 + Math.random() * 9000)}`
    window.setTimeout(() => {
      setSubmitting(false)
      setSubmittedTicket({
        id: referenceNumber,
        name: ticket.name.trim() || 'there',
        email: ticket.email.trim(),
        priority,
        category: ticket.category,
      })
    }, 650)
  }

  function resetTicket() {
    setSubmittedTicket(null)
    setTicket(initialTicket)
    setPriority('standard')
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)] lg:gap-12">
      {/* Left: Direct Escalation Channels */}
      <div className="space-y-5 lg:sticky lg:top-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: smoothEase }}
        >
          <p className="type-label inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-blue-700 shadow-xs shadow-blue-200/50">
            <span aria-hidden="true" className="size-2 rounded-full bg-blue-600" />
            Need Urgent Help?
          </p>
          <h2 className="type-section mt-3">
            Reach Us <span className="text-blue-600">Directly</span>
          </h2>
          <p className="type-lead mt-3 max-w-[38ch]">
            For time-sensitive issues, message us on WhatsApp or call our support line directly.
          </p>
        </motion.div>

        <div className="space-y-3">
          <motion.a
            href="https://wa.me/923294045454"
            target="_blank"
            rel="noreferrer"
            initial={reduceMotion ? false : { opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: smoothEase }}
            className="group flex items-center justify-between gap-3 rounded-2xl border border-white/85 bg-white/80 p-4 shadow-lg shadow-blue-200/50 backdrop-blur-md transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:border-blue-300/70 hover:shadow-xl hover:shadow-blue-200/70"
          >
            <div className="flex items-center gap-3.5">
              <span className="feature-card-icon grid size-11 place-items-center rounded-xl bg-emerald-100 text-emerald-700">
                <FaWhatsapp aria-hidden="true" className="size-5" />
              </span>
              <div>
                <p className="text-xs font-semibold tracking-wide text-emerald-700 uppercase">
                  Fastest · WhatsApp
                </p>
                <p className="text-base font-semibold text-[#102764]">+92 329 404 5454</p>
              </div>
            </div>
            <LuArrowUpRight aria-hidden="true" className="size-5 text-emerald-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>

          <motion.a
            href="tel:+923294045454"
            initial={reduceMotion ? false : { opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: smoothEase }}
            className="group flex items-center justify-between gap-3 rounded-2xl border border-white/85 bg-white/80 p-4 shadow-lg shadow-blue-200/50 backdrop-blur-md transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:border-blue-300/70 hover:shadow-xl hover:shadow-blue-200/70"
          >
            <div className="flex items-center gap-3.5">
              <span className="feature-card-icon grid size-11 place-items-center rounded-xl bg-blue-100 text-blue-700">
                <LuPhone aria-hidden="true" className="size-5" />
              </span>
              <div>
                <p className="text-xs font-semibold tracking-wide text-blue-700 uppercase">
                  Phone Support
                </p>
                <p className="text-base font-semibold text-[#102764]">+92 329 404 5454</p>
              </div>
            </div>
            <LuArrowUpRight aria-hidden="true" className="size-5 text-blue-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>

          <motion.a
            href="mailto:hello@weboptics.co"
            initial={reduceMotion ? false : { opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.16, ease: smoothEase }}
            className="group flex items-center justify-between gap-3 rounded-2xl border border-white/85 bg-white/80 p-4 shadow-lg shadow-blue-200/50 backdrop-blur-md transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:border-blue-300/70 hover:shadow-xl hover:shadow-blue-200/70"
          >
            <div className="flex items-center gap-3.5">
              <span className="feature-card-icon grid size-11 place-items-center rounded-xl bg-blue-100 text-blue-700">
                <LuMail aria-hidden="true" className="size-5" />
              </span>
              <div>
                <p className="text-xs font-semibold tracking-wide text-blue-700 uppercase">
                  Support Email
                </p>
                <p className="text-base font-semibold text-[#102764]">hello@weboptics.co</p>
              </div>
            </div>
            <LuArrowUpRight aria-hidden="true" className="size-5 text-blue-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
        </div>
      </div>

      {/* Right: Animated Support Ticket Form */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 24, filter: 'blur(6px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: smoothEase }}
        className="relative overflow-hidden rounded-[2rem] border border-white/85 bg-white/82 p-6 shadow-xl shadow-blue-200/60 backdrop-blur-md sm:p-8 lg:p-10"
      >
        <AnimatePresence mode="wait">
          {submittedTicket ? (
            <motion.div
              key="ticket-success"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 18 }}
              animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -12 }}
              transition={{ duration: 0.5, ease: smoothEase }}
              className="flex min-h-[460px] flex-col items-center justify-center py-6 text-center"
            >
              <motion.span
                initial={reduceMotion ? false : { scale: 0.6, rotate: -12 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                className="grid size-16 place-items-center rounded-2xl bg-blue-100 text-blue-600 shadow-md shadow-blue-200/70"
              >
                <LuCircleCheck aria-hidden="true" className="size-9" />
              </motion.span>
              <span className="mt-4 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold tracking-wider text-blue-700 tabular-nums ring-1 ring-blue-200">
                Ticket #{submittedTicket.id}
              </span>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#102764] sm:text-3xl">
                Support request logged, {submittedTicket.name}
              </h3>
              <p className="mt-2.5 max-w-[44ch] text-base leading-relaxed text-[#465b84]">
                Our engineering team has received your{' '}
                <span className="font-semibold text-[#102764]">{submittedTicket.category}</span>{' '}
                request and will update{' '}
                <span className="font-semibold text-[#102764]">{submittedTicket.email}</span>{' '}
                shortly.
              </p>
              <button
                type="button"
                onClick={resetTicket}
                className="action-motion type-action mt-7 inline-flex min-h-11 cursor-pointer items-center gap-2 primary-button px-5 shadow-md shadow-blue-300/70"
              >
                <LuRotateCcw aria-hidden="true" className="size-4" />
                Submit Another Request
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="ticket-form"
              onSubmit={handleSubmit}
              initial={reduceMotion ? false : 'hidden'}
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={formStagger}
              className="space-y-6"
            >
              <motion.div variants={reduceMotion ? undefined : fieldReveal}>
                <h3 className="text-xl font-semibold tracking-tight text-[#102764]">
                  Open a Support Ticket
                </h3>
                <p className="mt-1 text-sm text-[#465b84]">
                  Select the urgency and share the details — we’ll jump right on it.
                </p>
              </motion.div>

              <motion.fieldset variants={reduceMotion ? undefined : fieldReveal}>
                <legend className="block text-xs font-semibold text-[#354c78]">
                  Priority Level
                </legend>
                <div className="mt-2 grid grid-cols-2 gap-2 rounded-2xl border border-blue-200/80 bg-blue-50/70 p-1.5">
                  {priorityLevels.map((level) => {
                    const active = priority === level.id
                    return (
                      <button
                        key={level.id}
                        type="button"
                        onClick={() => setPriority(level.id)}
                        aria-pressed={active}
                        className={`relative isolate cursor-pointer rounded-xl px-3 py-2.5 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                          active ? 'text-white' : 'text-[#2b4270] hover:text-[#102764]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId={reduceMotion ? undefined : 'support-priority-pill'}
                            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                            className="absolute inset-0 -z-10 rounded-xl bg-linear-to-r from-[#1551f5] to-[#1b347d] shadow-sm shadow-blue-400/40"
                          />
                        )}
                        <span className="block text-sm font-semibold">{level.label}</span>
                        <span className={`block text-[11px] ${active ? 'text-blue-100' : 'text-[#5b7199]'}`}>
                          {level.hint}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </motion.fieldset>

              <motion.div
                variants={reduceMotion ? undefined : fieldReveal}
                className="grid gap-4 sm:grid-cols-2"
              >
                <div>
                  <label htmlFor="support-name" className="block text-xs font-semibold text-[#354c78]">
                    Your Name <span className="text-blue-600">*</span>
                  </label>
                  <input
                    id="support-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Alex Morgan"
                    value={ticket.name}
                    onChange={updateField}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="support-email" className="block text-xs font-semibold text-[#354c78]">
                    Email Address <span className="text-blue-600">*</span>
                  </label>
                  <input
                    id="support-email"
                    name="email"
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={ticket.email}
                    onChange={updateField}
                    className={inputClass}
                  />
                </div>
              </motion.div>

              <motion.div
                variants={reduceMotion ? undefined : fieldReveal}
                className="grid gap-4 sm:grid-cols-2"
              >
                <div>
                  <label htmlFor="support-website" className="block text-xs font-semibold text-[#354c78]">
                    Website URL <span className="text-blue-600">*</span>
                  </label>
                  <input
                    id="support-website"
                    name="website"
                    type="url"
                    required
                    placeholder="https://yourwebsite.com"
                    value={ticket.website}
                    onChange={updateField}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="support-category" className="block text-xs font-semibold text-[#354c78]">
                    Issue Category
                  </label>
                  <select
                    id="support-category"
                    name="category"
                    value={ticket.category}
                    onChange={updateField}
                    className={inputClass}
                  >
                    {issueCategories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
              </motion.div>

              <motion.div variants={reduceMotion ? undefined : fieldReveal}>
                <label htmlFor="support-details" className="block text-xs font-semibold text-[#354c78]">
                  Describe the issue <span className="text-blue-600">*</span>
                </label>
                <textarea
                  id="support-details"
                  name="details"
                  rows={4}
                  required
                  placeholder="Share what happened, which page is affected, and any steps to reproduce..."
                  value={ticket.details}
                  onChange={updateField}
                  className={`${inputClass} resize-y`}
                />
              </motion.div>

              <motion.div
                variants={reduceMotion ? undefined : fieldReveal}
                className="flex justify-end border-t border-blue-100 pt-5"
              >
                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={reduceMotion || submitting ? undefined : { y: -2, scale: 1.02 }}
                  whileTap={reduceMotion || submitting ? undefined : { scale: 0.97 }}
                  className="action-motion type-action inline-flex min-h-12 cursor-pointer items-center gap-2.5 primary-button px-7 shadow-lg shadow-blue-400/40 disabled:cursor-wait disabled:opacity-75"
                >
                  <LuSend aria-hidden="true" className="size-4" />
                  {submitting ? 'Submitting…' : 'Submit Support Request'}
                </motion.button>
              </motion.div>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

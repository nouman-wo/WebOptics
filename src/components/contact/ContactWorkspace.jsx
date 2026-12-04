import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  LuArrowUpRight,
  LuCheck,
  LuCircleCheck,
  LuCopy,
  LuMail,
  LuPhone,
  LuRotateCcw,
  LuSend,
} from 'react-icons/lu'
import { FaWhatsapp } from 'react-icons/fa'
import SectionCornerCircles from '../home/SectionCornerCircles.jsx'

const serviceOptions = [
  'Web Design / UX',
  'Web Development',
  'Ecommerce Solutions',
  'Search Engine Optimization',
  'WordPress Speed Optimization',
  'Conversion Rate Optimization',
  'Plugin Development',
  'Continuous Improvements',
  'Maintenance & Support',
]

const directChannels = [
  {
    id: 'call',
    label: 'Call Us',
    value: '+92 329 404 5454',
    href: 'tel:+923294045454',
    copyValue: '+92 329 404 5454',
    hint: 'Mon – Sat · Direct line',
    Icon: LuPhone,
    external: false,
  },
  {
    id: 'email',
    label: 'Email Us',
    value: 'hello@weboptics.co',
    href: 'mailto:hello@weboptics.co',
    copyValue: 'hello@weboptics.co',
    hint: 'Send briefs, docs, or links',
    Icon: LuMail,
    external: false,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: '+92 329 404 5454',
    href: 'https://wa.me/923294045454',
    copyValue: null,
    hint: 'Quick chat on WhatsApp',
    Icon: FaWhatsapp,
    external: true,
  },
]

const nextSteps = [
  { step: '01', text: 'We review your goals, selected services, and current website.' },
  { step: '02', text: 'We reach out within 24 hours to schedule a quick discovery call.' },
  { step: '03', text: 'You receive a clear scope, realistic timeline, and tailored quote.' },
]

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  company: '',
  website: '',
  message: '',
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

const pillContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.035 },
  },
}

const pillItem = {
  hidden: { opacity: 0, scale: 0.9, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.42, ease: smoothEase },
  },
}

const inputClass =
  'mt-1.5 w-full rounded-xl border border-blue-200/80 bg-white/90 px-4 py-3 text-sm text-[#102764] placeholder:text-[#7c90b4] shadow-xs transition-[border-color,box-shadow,background-color] duration-200 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-500/15 focus:outline-none'

export default function ContactWorkspace() {
  const reduceMotion = useReducedMotion()
  const [selectedServices, setSelectedServices] = useState(['Web Development'])
  const [form, setForm] = useState(initialForm)
  const [copiedId, setCopiedId] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [submittedData, setSubmittedData] = useState(null)

  const requiredFilled = [
    form.firstName,
    form.lastName,
    form.email,
    form.company,
    form.website,
  ].filter((value) => value.trim().length > 0).length
  const completionPercent = Math.round((requiredFilled / 5) * 100)

  function toggleService(service) {
    setSelectedServices((current) =>
      current.includes(service)
        ? current.filter((item) => item !== service)
        : [...current, service]
    )
  }

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function handleCopy(id, text) {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(id)
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current))
      }, 1800)
    } catch {
      // Clipboard API unavailable in non-secure contexts
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (submitting) return
    setSubmitting(true)

    window.setTimeout(() => {
      setSubmitting(false)
      setSubmittedData({
        firstName: form.firstName.trim() || 'there',
        email: form.email.trim(),
        services: [...selectedServices],
      })
    }, 650)
  }

  function resetForm() {
    setSubmittedData(null)
    setForm(initialForm)
  }

  return (
    <section
      aria-labelledby="contact-workspace-heading"
      className="about-section-background home-section-spacing relative isolate overflow-x-clip text-[#102764]"
    >
      <SectionCornerCircles corners={['top-right', 'bottom-left']} />

      <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.25fr)] lg:gap-12">
        {/* Left Column: Direct Contact Channels + Process Card */}
        <div className="space-y-6 lg:sticky lg:top-8">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: smoothEase }}
          >
            <p className="type-label inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-blue-700 shadow-xs shadow-blue-200/50">
              <span aria-hidden="true" className="size-2 rounded-full bg-blue-600" />
              Direct Channels
            </p>
            <h2 id="contact-workspace-heading" className="type-section mt-3">
              Not big on <span className="text-blue-600">forms?</span>
            </h2>
            <p className="type-lead mt-3 max-w-[38ch]">
              Reach out directly via phone, email, or WhatsApp — whichever is fastest for you.
            </p>
          </motion.div>

          <ul className="space-y-3">
            {directChannels.map(({ id, label, value, href, copyValue, hint, Icon, external }, index) => {
              const isCopied = copiedId === id

              return (
                <motion.li
                  key={id}
                  initial={reduceMotion ? false : { opacity: 0, x: -16, filter: 'blur(4px)' }}
                  whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: index * 0.08, ease: smoothEase }}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-white/85 bg-white/80 p-4 shadow-lg shadow-blue-200/50 backdrop-blur-md transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:border-blue-300/70 hover:shadow-xl hover:shadow-blue-200/70"
                >
                  <a
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noreferrer' : undefined}
                    className="flex min-w-0 flex-1 items-center gap-3.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
                  >
                    <span
                      aria-hidden="true"
                      className={`feature-card-icon grid size-11 shrink-0 place-items-center rounded-xl ${
                        id === 'whatsapp'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      <Icon className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold tracking-wide text-blue-700 uppercase">
                        {label}
                      </p>
                      <p className="truncate text-base font-semibold text-[#102764] transition-colors group-hover:text-blue-700">
                        {value}
                      </p>
                      <p className="text-xs text-[#465b84]">{hint}</p>
                    </div>
                  </a>

                  {copyValue ? (
                    <button
                      type="button"
                      onClick={() => handleCopy(id, copyValue)}
                      aria-label={`Copy ${label}`}
                      className="action-motion grid size-9 shrink-0 cursor-pointer place-items-center rounded-xl border border-blue-200/80 bg-white/85 text-[#465b84] hover:border-blue-400 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                      {isCopied ? (
                        <LuCheck aria-hidden="true" className="size-4 text-emerald-600" />
                      ) : (
                        <LuCopy aria-hidden="true" className="size-4" />
                      )}
                    </button>
                  ) : (
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${label}`}
                      className="action-motion grid size-9 shrink-0 place-items-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                    >
                      <LuArrowUpRight aria-hidden="true" className="size-4" />
                    </a>
                  )}
                </motion.li>
              )
            })}
          </ul>

          {/* Deep Navy Mini Process Card */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20, filter: 'blur(4px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.16, ease: smoothEase }}
            className="hero-surface relative isolate overflow-hidden rounded-3xl border border-blue-300/20 p-6 text-white shadow-xl shadow-blue-950/20"
          >
            <p className="text-xs font-semibold tracking-[0.14em] text-blue-300 uppercase">
              What happens next
            </p>
            <ol className="mt-4 space-y-3.5">
              {nextSteps.map(({ step, text }) => (
                <li key={step} className="flex items-start gap-3 text-sm leading-relaxed text-blue-100/90">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-blue-500/25 text-[11px] font-semibold tabular-nums text-blue-200 ring-1 ring-blue-300/30">
                    {step}
                  </span>
                  <span>{text}</span>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>

        {/* Right Column: Interactive Animated Project Brief Form */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.985, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: smoothEase }}
          className="relative overflow-hidden rounded-[2rem] border border-white/85 bg-white/82 p-6 shadow-xl shadow-blue-200/60 backdrop-blur-md sm:p-8 lg:p-10"
        >
          {/* Live animated top progress bar */}
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-blue-100/80">
            <motion.div
              className="h-full bg-linear-to-r from-[#1551f5] via-blue-500 to-sky-400"
              initial={false}
              animate={{ width: `${submittedData ? 100 : Math.max(12, completionPercent)}%` }}
              transition={{ duration: 0.45, ease: smoothEase }}
            />
          </div>

          <AnimatePresence mode="wait">
            {submittedData ? (
              <motion.div
                key="success"
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 18 }}
                animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -12 }}
                transition={{ duration: 0.5, ease: smoothEase }}
                className="flex min-h-[520px] flex-col items-center justify-center py-8 text-center"
              >
                <motion.span
                  initial={reduceMotion ? false : { scale: 0.6, rotate: -12 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                  className="grid size-16 place-items-center rounded-2xl bg-blue-100 text-blue-600 shadow-md shadow-blue-200/70"
                >
                  <LuCircleCheck aria-hidden="true" className="size-9" />
                </motion.span>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-[#102764] sm:text-3xl">
                  Thanks, {submittedData.firstName}!
                </h3>
                <p className="mt-2.5 max-w-[42ch] text-base leading-relaxed text-[#465b84]">
                  We’ve received your message and will reply to{' '}
                  <span className="font-semibold text-[#102764]">{submittedData.email}</span> within
                  24 hours.
                </p>

                {submittedData.services.length > 0 && (
                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    {submittedData.services.map((service) => (
                      <span
                        key={service}
                        className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-200"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="action-motion type-action inline-flex min-h-11 cursor-pointer items-center gap-2 primary-button px-5 shadow-md shadow-blue-300/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
                  >
                    <LuRotateCcw aria-hidden="true" className="size-4" />
                    Send Another Message
                  </button>
                  <a
                    href="https://wa.me/923294045454"
                    target="_blank"
                    rel="noreferrer"
                    className="action-motion type-action inline-flex min-h-11 items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-5 text-emerald-800 hover:bg-emerald-100"
                  >
                    <FaWhatsapp aria-hidden="true" className="size-4" />
                    Chat on WhatsApp
                  </a>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={reduceMotion ? false : 'hidden'}
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={formStagger}
                className="space-y-8"
              >
                {/* Service Interest Selector */}
                <motion.fieldset variants={reduceMotion ? undefined : fieldReveal}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <legend className="text-lg font-semibold tracking-tight text-[#102764]">
                      I’m interested in…
                    </legend>
                    <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-blue-700">
                      {selectedServices.length} selected
                    </span>
                  </div>

                  <motion.div
                    variants={reduceMotion ? undefined : pillContainer}
                    className="mt-4 flex flex-wrap gap-2.5"
                  >
                    {serviceOptions.map((service) => {
                      const active = selectedServices.includes(service)
                      return (
                        <motion.button
                          key={service}
                          type="button"
                          variants={reduceMotion ? undefined : pillItem}
                          onClick={() => toggleService(service)}
                          aria-pressed={active}
                          whileHover={reduceMotion ? undefined : { y: -2 }}
                          whileTap={reduceMotion ? undefined : { scale: 0.95 }}
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                            active
                              ? 'border-blue-600 bg-linear-to-r from-[#1551f5] to-[#1b347d] text-white shadow-md shadow-blue-400/35'
                              : 'border-blue-200/80 bg-white/90 text-[#2b4270] hover:border-blue-400 hover:bg-blue-50/70'
                          }`}
                        >
                          {active && <LuCheck aria-hidden="true" className="size-3.5 shrink-0" />}
                          {service}
                        </motion.button>
                      )
                    })}
                  </motion.div>
                </motion.fieldset>

                {/* Contact Info Inputs */}
                <div className="space-y-4">
                  <motion.div
                    variants={reduceMotion ? undefined : fieldReveal}
                    className="flex flex-wrap items-center justify-between gap-2"
                  >
                    <h3 className="text-lg font-semibold tracking-tight text-[#102764]">
                      My contact info:
                    </h3>
                    <span className="text-xs font-medium tabular-nums text-[#465b84]">
                      {requiredFilled} / 5 required fields
                    </span>
                  </motion.div>

                  <motion.div
                    variants={reduceMotion ? undefined : fieldReveal}
                    className="grid gap-4 sm:grid-cols-2"
                  >
                    <div>
                      <label htmlFor="contact-first-name" className="block text-xs font-semibold text-[#354c78]">
                        First Name <span className="text-blue-600">*</span>
                      </label>
                      <input
                        id="contact-first-name"
                        name="firstName"
                        type="text"
                        required
                        autoComplete="given-name"
                        placeholder="Alex"
                        value={form.firstName}
                        onChange={updateField}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-last-name" className="block text-xs font-semibold text-[#354c78]">
                        Last Name <span className="text-blue-600">*</span>
                      </label>
                      <input
                        id="contact-last-name"
                        name="lastName"
                        type="text"
                        required
                        autoComplete="family-name"
                        placeholder="Morgan"
                        value={form.lastName}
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
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-[#354c78]">
                        Email <span className="text-blue-600">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="alex@company.com"
                        value={form.email}
                        onChange={updateField}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#354c78]">
                        Phone
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+92 300 000 0000"
                        value={form.phone}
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
                      <label htmlFor="contact-company" className="block text-xs font-semibold text-[#354c78]">
                        Company Name <span className="text-blue-600">*</span>
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        required
                        autoComplete="organization"
                        placeholder="Your Company"
                        value={form.company}
                        onChange={updateField}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-website" className="block text-xs font-semibold text-[#354c78]">
                        Website URL <span className="text-blue-600">*</span>
                      </label>
                      <input
                        id="contact-website"
                        name="website"
                        type="url"
                        required
                        placeholder="https://yourwebsite.com"
                        value={form.website}
                        onChange={updateField}
                        className={inputClass}
                      />
                    </div>
                  </motion.div>

                  <motion.div variants={reduceMotion ? undefined : fieldReveal}>
                    <div className="flex items-center justify-between gap-2">
                      <label htmlFor="contact-message" className="block text-xs font-semibold text-[#354c78]">
                        Your message
                      </label>
                      <span className="text-[11px] tabular-nums text-[#6d82a8]">
                        {form.message.length} / 1000
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      maxLength={1000}
                      placeholder="Tell us about your project, goals, or timeline..."
                      value={form.message}
                      onChange={updateField}
                      className={`${inputClass} resize-y`}
                    />
                  </motion.div>
                </div>

                {/* Submit Row */}
                <motion.div
                  variants={reduceMotion ? undefined : fieldReveal}
                  className="flex flex-wrap items-center justify-between gap-4 border-t border-blue-100 pt-6"
                >
                  <p className="text-xs text-[#465b84]">
                    We respect your privacy — your details are never shared with third parties.
                  </p>
                  <motion.button
                    type="submit"
                    disabled={submitting}
                    whileHover={reduceMotion || submitting ? undefined : { y: -2, scale: 1.02 }}
                    whileTap={reduceMotion || submitting ? undefined : { scale: 0.97 }}
                    className="action-motion type-action inline-flex min-h-12 cursor-pointer items-center gap-2.5 primary-button px-7 shadow-lg shadow-blue-400/40 disabled:cursor-wait disabled:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
                  >
                    <LuSend aria-hidden="true" className="size-4" />
                    {submitting ? 'Sending…' : 'Send Message'}
                  </motion.button>
                </motion.div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  LuArrowRight,
  LuCookie,
  LuDatabase,
  LuEye,
  LuFileCheck2,
  LuGlobe,
  LuLock,
  LuMail,
} from 'react-icons/lu'
import SectionCornerCircles from '../home/SectionCornerCircles.jsx'

const policySections = [
  {
    id: 'information-we-collect',
    number: '01',
    title: 'Information We Collect',
    Icon: LuDatabase,
    summary:
      'We only collect information you intentionally share with us or minimal technical data needed to keep our website fast, secure, and reliable.',
    points: [
      'Contact details you submit via our forms — such as your name, email address, phone number, company name, website URL, and project inquiry.',
      'Project communications, support requests, and files you choose to share while working with the WebOptics team.',
      'Basic technical diagnostics (browser type, device viewport, and anonymized performance metrics) used solely to improve speed and accessibility.',
    ],
  },
  {
    id: 'how-we-use-information',
    number: '02',
    title: 'How We Use Your Information',
    Icon: LuFileCheck2,
    summary:
      'Every piece of information we collect has a clear, practical purpose directly tied to serving your inquiry or delivering your digital product.',
    points: [
      'Responding to your inquiries, preparing tailored project scopes, and scheduling discovery calls.',
      'Designing, developing, optimizing, and maintaining websites, stores, and custom plugins on your behalf.',
      'Providing ongoing technical support, security alerts, and important service updates.',
    ],
  },
  {
    id: 'cookies-and-analytics',
    number: '03',
    title: 'Cookies & Analytics',
    Icon: LuCookie,
    summary:
      'We keep tracking minimal and transparent — no intrusive ad-retargeting networks or hidden behavioral profiling.',
    points: [
      'Essential cookies help preserve smooth navigation, accessibility preferences, and form reliability.',
      'Aggregated, privacy-friendly analytics help us understand which pages and resources are most helpful to visitors.',
      'You can disable or clear cookies anytime in your browser settings without losing access to our core site.',
    ],
  },
  {
    id: 'data-security-and-retention',
    number: '04',
    title: 'Data Security & Retention',
    Icon: LuLock,
    summary:
      'Protecting client trust is foundational to how we build software and handle communications.',
    points: [
      'All website traffic and inquiry submissions are protected with modern TLS encryption in transit.',
      'Access to client project credentials and contact records is strictly limited to authorized WebOptics team members.',
      'We retain inquiry and project records only as long as needed to support our working relationship or meet legal obligations.',
    ],
  },
  {
    id: 'third-party-services',
    number: '05',
    title: 'Third-Party Services',
    Icon: LuGlobe,
    summary:
      'When we integrate trusted infrastructure partners, we choose providers with strong privacy and security standards.',
    points: [
      'Hosting, email delivery, and analytics infrastructure partners process data strictly under confidentiality obligations.',
      'External links (such as WhatsApp, LinkedIn, or GitHub) are governed by their respective privacy policies once you leave our site.',
      'We never share client lists, project briefs, or contact details with marketers or data brokers.',
    ],
  },
  {
    id: 'your-privacy-rights',
    number: '06',
    title: 'Your Privacy Rights',
    Icon: LuEye,
    summary:
      'You remain in full control of any personal information you share with WebOptics.',
    points: [
      'Request a copy of the personal contact information we hold about you.',
      'Ask us to correct inaccurate details or permanently delete your inquiry records.',
      'Opt out of non-essential follow-up communications at any time with a single message.',
    ],
  },
  {
    id: 'contact-privacy-team',
    number: '07',
    title: 'Questions & Policy Updates',
    Icon: LuMail,
    summary:
      'If we update this policy to reflect new services or legal standards, we will post the revised date clearly at the top of this page.',
    points: [
      'Email our privacy team directly at hello@weboptics.co for any data access or deletion request.',
      'Call or message us at +92 329 404 5454 if you prefer to speak directly with our team.',
      'We respond to all privacy inquiries promptly, typically within 1–2 business days.',
    ],
  },
]

const smoothEase = [0.22, 1, 0.36, 1]

export default function PrivacyPolicyContent() {
  const reduceMotion = useReducedMotion()
  const [activeId, setActiveId] = useState(policySections[0].id)

  useEffect(() => {
    const elements = policySections
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-18% 0px -62% 0px', threshold: 0.05 }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  function scrollToPolicySection(event, id) {
    event.preventDefault()
    setActiveId(id)
    const target = document.getElementById(id)
    target?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <section className="about-section-background home-section-spacing relative isolate overflow-x-clip text-[#102764]">
      <SectionCornerCircles corners={['top-right', 'bottom-left']} />

      <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-12">
        <aside className="space-y-5 lg:sticky lg:top-8">
          <motion.nav
            aria-label="Privacy policy sections"
            initial={reduceMotion ? false : { opacity: 0, x: -16, filter: 'blur(4px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: smoothEase }}
            className="rounded-3xl border border-white/85 bg-white/75 p-4 shadow-lg shadow-blue-200/55 backdrop-blur-md"
          >
            <p className="px-3 pb-2 text-xs font-semibold tracking-[0.14em] text-blue-700 uppercase">
              On this page
            </p>
            <ul className="space-y-1">
              {policySections.map(({ id, number, title }) => {
                const isActive = activeId === id
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={(event) => scrollToPolicySection(event, id)}
                      className={`relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'text-white'
                          : 'text-[#354c78] hover:bg-blue-50/80 hover:text-[#102764]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId={reduceMotion ? undefined : 'privacy-toc-active'}
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-xl bg-linear-to-r from-[#1551f5] to-[#1b347d] shadow-sm shadow-blue-400/40"
                        />
                      )}
                      <span
                        className={`text-xs font-semibold tabular-nums ${
                          isActive ? 'text-blue-200' : 'text-blue-600/80'
                        }`}
                      >
                        {number}
                      </span>
                      <span className="truncate">{title}</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </motion.nav>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: smoothEase }}
            className="hero-surface rounded-3xl border border-blue-300/20 p-5 text-white shadow-xl shadow-blue-950/20"
          >
            <p className="text-xs font-semibold tracking-[0.14em] text-blue-300 uppercase">
              Need clarification?
            </p>
            <p className="mt-2 text-sm leading-relaxed text-blue-100/85">
              Have questions about your data or want to request deletion? Our team is happy to
              help directly.
            </p>
            <Link
              to="/contact"
              className="action-motion type-action mt-4 inline-flex min-h-10 items-center gap-2 rounded-full bg-white px-4 text-[#102764] hover:bg-blue-50"
            >
              Contact WebOptics
              <LuArrowRight aria-hidden="true" className="size-4 text-blue-600" />
            </Link>
          </motion.div>
        </aside>

        <div className="space-y-5">
          {policySections.map(({ id, number, title, Icon, summary, points }, index) => (
            <motion.article
              key={id}
              id={id}
              initial={reduceMotion ? false : { opacity: 0, y: 24, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: Math.min(index * 0.05, 0.2), ease: smoothEase }}
              className="scroll-mt-8 rounded-3xl border border-white/85 bg-white/80 p-6 shadow-lg shadow-blue-200/50 backdrop-blur-md transition-[border-color,box-shadow] duration-300 hover:border-blue-300/70 hover:shadow-xl hover:shadow-blue-200/70 sm:p-8"
            >
              <div className="flex flex-wrap items-center gap-3.5">
                <span
                  aria-hidden="true"
                  className="grid size-11 shrink-0 place-items-center rounded-2xl bg-blue-100 text-blue-700"
                >
                  <Icon className="size-5" />
                </span>
                <div>
                  <span className="text-xs font-semibold tracking-[0.16em] text-blue-600 tabular-nums uppercase">
                    Section {number}
                  </span>
                  <h2 className="text-xl leading-snug font-semibold tracking-tight text-[#102764] sm:text-2xl">
                    {title}
                  </h2>
                </div>
              </div>

              <p className="mt-4 text-base leading-relaxed text-[#354c78]">{summary}</p>

              <ul className="mt-4 space-y-2.5 border-t border-blue-100 pt-4">
                {points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#465b84] sm:text-[15px]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-blue-600"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

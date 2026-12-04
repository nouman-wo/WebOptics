import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  LuArrowRight, LuHeadphones, LuMinus, LuPlus,
} from 'react-icons/lu'
import SectionReveal from './SectionReveal.jsx'
import { eyebrowReveal, headerContainer, headingReveal, sectionReveal as reveal, subheadingReveal } from './sectionReveal.js'

const faqImage = `${import.meta.env.BASE_URL}images/home/faqs.png`

const faqs = [
  {
    question: 'What services does WebOptics offer?',
    answer: 'We offer web design, custom development, e-commerce, SEO, WordPress optimization, and ongoing website support.',
  },
  {
    question: 'How long does it take to complete a project?',
    answer: 'Timelines depend on the scope, features, and feedback needed. We’ll agree on milestones and a delivery schedule before work starts.',
  },
  {
    question: 'What is your pricing model?',
    answer: 'We scope and quote each project based on what you need. The proposal outlines the deliverables, costs, and payment schedule.',
  },
  {
    question: 'Do you provide ongoing support?',
    answer: 'Yes. We can help with updates, fixes, and maintenance after launch. We’ll discuss the support that makes sense for your site or app.',
  },
  {
    question: 'Can I request a custom solution?',
    answer: 'Yes. Tell us what you’re trying to achieve and how your team works today. We’ll help you define what to build and where to start.',
  },
]

export default function HomeFaq() {
  return (
    <section id="faq" tabIndex={-1} aria-labelledby="home-faq-heading" className="about-section-background home-section-spacing relative isolate overflow-hidden text-[#102764]">
      <span aria-hidden="true" className="pointer-events-none absolute top-24 left-5 -z-10 h-14 w-20 bg-[radial-gradient(circle,#9dc2ff_1px,transparent_1.5px)] bg-size-[14px_14px]" />
      <div className="mx-auto max-w-7xl">
        <SectionReveal as="header" amount={.35} variants={headerContainer} className="mx-auto max-w-3xl text-center">
          <motion.p variants={eyebrowReveal} className="type-label inline-block rounded-lg bg-blue-100/70 px-4 py-2 text-blue-700">FAQs</motion.p>
          <motion.h2 id="home-faq-heading" variants={headingReveal} className="type-section mt-3">
            Frequently Asked <span className="text-blue-600">Questions</span>
          </motion.h2>
          <motion.p variants={subheadingReveal} className="type-lead mx-auto mt-3 max-w-xl">
            Find answers to common questions about our services and how we work.
          </motion.p>
        </SectionReveal>

        <div className="mt-9 grid gap-6 lg:grid-cols-[4fr_6fr]">
          <SectionReveal amount={.35} variants={reveal} custom={{ x: -22, y: 8 }} className="flex flex-col justify-between gap-5 lg:row-start-1">
            <img src={faqImage} alt="" width={1424} height={1104} loading="lazy" decoding="async" className="mx-auto w-full max-w-sm rounded-2xl mix-blend-multiply" />
            <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-blue-100 bg-white p-4 shadow-sm">
              <LuHeadphones aria-hidden="true" className="size-7 shrink-0 text-blue-600" />
              <div className="flex-1">
                <h3 className="type-card-title text-base">Still have questions?</h3>
                <p className="mt-1 text-sm text-[#465b84]">Tell us how we can help.</p>
              </div>
              <Link to="/contact" className="action-motion type-action inline-flex min-h-11 items-center gap-2 primary-button px-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">
                <LuArrowRight aria-hidden="true" className="size-4" /> Contact Us
              </Link>
            </div>
          </SectionReveal>

          <div className="row-start-1 grid content-start gap-2.5 lg:col-start-2">
            {faqs.map(({ question, answer }, index) => (
              <SectionReveal as="details" key={question} name="home-faq" open={index === 0} variants={reveal} custom={{ x: 18, y: 6, delay: index * .07 }} className="group rounded-2xl border border-blue-100 bg-white shadow-sm">
                <summary className="action-motion flex min-h-16 cursor-pointer list-none items-center gap-3 rounded-2xl px-4 py-3 font-semibold hover:bg-blue-50/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 [&::-webkit-details-marker]:hidden">
                  <span className="flex-1">{question}</span>
                  <LuPlus aria-hidden="true" className="size-5 shrink-0 text-blue-600 group-open:hidden" />
                  <LuMinus aria-hidden="true" className="hidden size-5 shrink-0 text-blue-600 group-open:block" />
                </summary>
                <p className="px-4 pb-4 text-[#465b84]">{answer}</p>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

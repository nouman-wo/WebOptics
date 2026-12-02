import { Link } from 'react-router-dom'
import {
  LuArrowRight, LuCodeXml, LuDollarSign, LuHandshake, LuHeadphones, LuMinus, LuPlus, LuRocket, LuShieldCheck,
} from 'react-icons/lu'

const faqImage = `${import.meta.env.BASE_URL}images/home/faqs.png`

const faqs = [
  {
    question: 'What services does WebOptics offer?',
    answer: 'We offer web design, custom development, e-commerce, SEO, WordPress optimization, and ongoing website support.',
    Icon: LuCodeXml,
  },
  {
    question: 'How long does it take to complete a project?',
    answer: 'Timelines depend on the scope, features, and feedback needed. We’ll agree on milestones and a delivery schedule before work starts.',
    Icon: LuRocket,
  },
  {
    question: 'What is your pricing model?',
    answer: 'We scope and quote each project based on what you need. The proposal outlines the deliverables, costs, and payment schedule.',
    Icon: LuDollarSign,
  },
  {
    question: 'Do you provide ongoing support?',
    answer: 'Yes. We can help with updates, fixes, and maintenance after launch. We’ll discuss the support that makes sense for your site or app.',
    Icon: LuShieldCheck,
  },
  {
    question: 'Can I request a custom solution?',
    answer: 'Yes. Tell us what you’re trying to achieve and how your team works today. We’ll help you define what to build and where to start.',
    Icon: LuHandshake,
  },
]

export default function HomeFaq() {
  return (
    <section id="faq" tabIndex={-1} aria-labelledby="home-faq-heading" className="about-section-background relative isolate overflow-hidden px-5 py-14 text-[#102764] sm:px-8 lg:py-20">
      <span aria-hidden="true" className="pointer-events-none absolute top-24 left-5 -z-10 h-14 w-20 bg-[radial-gradient(circle,#9dc2ff_1px,transparent_1.5px)] bg-size-[14px_14px]" />
      <div className="mx-auto max-w-7xl">
        <header className="mx-auto max-w-3xl text-center">
          <p className="type-label inline-block rounded-lg bg-blue-100/70 px-4 py-2 text-blue-700">FAQs</p>
          <h2 id="home-faq-heading" className="type-section mt-4">
            Frequently Asked <span className="text-blue-600">Questions</span>
          </h2>
          <p className="type-lead mx-auto mt-3 max-w-xl text-[#465b84]">
            Find answers to common questions about our services and how we work.
          </p>
        </header>

        <div className="mt-9 grid gap-6 lg:grid-cols-[4fr_6fr]">
          <div className="flex flex-col justify-between gap-5 lg:row-start-1">
            <img src={faqImage} alt="" width={1424} height={1104} loading="lazy" decoding="async" className="mx-auto w-full max-w-sm rounded-2xl mix-blend-multiply" />
            <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-blue-100 bg-white p-4 shadow-sm">
              <LuHeadphones aria-hidden="true" className="size-7 shrink-0 text-blue-600" />
              <div className="flex-1">
                <h3 className="type-card-title text-base">Still have questions?</h3>
                <p className="mt-1 text-sm text-[#465b84]">Tell us how we can help.</p>
              </div>
              <Link to="/contact" className="type-action inline-flex min-h-11 items-center gap-2 rounded-full bg-blue-700 px-4 text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">
                <LuArrowRight aria-hidden="true" className="size-4" /> Contact Us
              </Link>
            </div>
          </div>

          <div className="row-start-1 grid content-start gap-2.5 lg:col-start-2">
            {faqs.map(({ question, answer, Icon }, index) => (
              <details key={question} name="home-faq" open={index === 0} className="group rounded-2xl border border-blue-100 bg-white shadow-sm">
                <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 rounded-2xl px-4 py-3 font-semibold hover:bg-blue-50/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 [&::-webkit-details-marker]:hidden">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="flex-1">{question}</span>
                  <LuPlus aria-hidden="true" className="size-5 shrink-0 text-blue-600 group-open:hidden" />
                  <LuMinus aria-hidden="true" className="hidden size-5 shrink-0 text-blue-600 group-open:block" />
                </summary>
                <p className="px-4 pb-4 text-[#465b84] sm:pl-[4.25rem]">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

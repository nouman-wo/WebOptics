import { Link } from 'react-router-dom'
import { LuArrowUpRight, LuSend } from 'react-icons/lu'
import SectionReveal from '../home/SectionReveal.jsx'

export default function ServicesCta() {
  return (
    <section aria-labelledby="services-cta-heading" className="bg-[#f7f9ff] px-5 pb-14 text-[#102764] sm:px-8 sm:pb-16 lg:px-[4.25%]">
      <SectionReveal as="div" amount={0.2} className="relative isolate mx-auto flex max-w-7xl items-center overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-r from-[#e4efff] via-[#d9e8ff] to-[#c9e0ff] px-6 py-8 shadow-sm shadow-blue-200/50 sm:px-10 sm:py-10">
        <div className="relative z-10 max-w-xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.12em] text-blue-700"><LuSend aria-hidden="true" /> Let’s build something great</p>
          <h2 id="services-cta-heading" className="mt-3 text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">Ready to start your project?</h2>
          <p className="mt-2 max-w-[48ch] text-sm leading-6 text-[#465b84] sm:text-base">Get in touch today and turn your ideas into a digital experience that works for your business.</p>
          <Link to="/contact" className="action-motion type-action mt-5 inline-flex min-h-11 items-center gap-2 primary-button px-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">Contact us <LuArrowUpRight aria-hidden="true" className="size-4" /></Link>
        </div>
        <img src={`${import.meta.env.BASE_URL}images/services/ctaservices.png`} alt="Paper plane, checklist, and target illustration" className="pointer-events-none absolute -right-8 bottom-0 hidden h-[115%] w-[48%] object-contain object-bottom drop-shadow-md sm:block" loading="lazy" />
      </SectionReveal>
    </section>
  )
}

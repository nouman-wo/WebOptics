import { Link } from 'react-router-dom'
import { LuArrowRight, LuSend, LuZap } from 'react-icons/lu'
import { ImpactStatItems } from './HomeImpact.jsx'
import SectionCornerCircles from './SectionCornerCircles.jsx'

const rocketImage = `${import.meta.env.BASE_URL}images/home/rocket.png`

export default function HomeCta() {
  return (
    <section aria-labelledby="home-cta-heading" className="about-section-background relative isolate overflow-hidden px-5 py-12 text-[#102764] sm:px-8 lg:pt-24 lg:pb-10">
      <SectionCornerCircles />
      <div className="relative mx-auto max-w-7xl">
        <div className="lg:max-w-[55%] lg:pb-12">
          <p className="type-label inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-blue-700">
            <LuZap aria-hidden="true" className="size-4 fill-current" />
            Let’s Grow Together
          </p>
          <h2 id="home-cta-heading" className="type-section mt-4 xl:text-6xl">
            Ready to Build Something <span className="text-blue-600">Amazing?</span>
          </h2>
          <p className="type-lead mt-5 max-w-[43ch] text-[#465b84]">
            Tell us what you want to build. We’ll help you turn your idea into a website, app, or custom software that works for your business.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-5">
            <Link to="/contact" className="type-action inline-flex min-h-12 items-center gap-2 rounded-full bg-blue-700 px-5 text-white shadow-md shadow-blue-300/70 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">
              <LuSend aria-hidden="true" className="size-4" />
              Get in Touch
            </Link>
            <Link to="/projects" className="type-action inline-flex min-h-12 items-center gap-2 rounded-full px-3 text-[#102764] hover:bg-white/65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">
              <span className="grid size-9 place-items-center rounded-full bg-blue-100 text-blue-700">
                <LuArrowRight aria-hidden="true" className="size-4" />
              </span>
              View Our Work
            </Link>
          </div>
        </div>

        <img
          src={rocketImage}
          alt=""
          width={1536}
          height={1024}
          loading="lazy"
          decoding="async"
          className="mt-7 w-full rounded-2xl lg:absolute lg:top-1/2 lg:-right-8 lg:-z-10 lg:mt-0 lg:w-[62%] lg:-translate-y-1/2 lg:rounded-none lg:[mask-image:radial-gradient(ellipse_at_64%_48%,black_35%,transparent_76%)]"
        />

        <dl className="relative mt-6 grid grid-cols-2 gap-y-5 rounded-3xl border border-white/70 bg-white/70 px-2 py-5 shadow-sm shadow-blue-200/80 sm:px-4 lg:mt-0 lg:grid-cols-4 lg:rounded-full">
          <ImpactStatItems renderStat={({ value, label, Icon }) => (
            <div key={label} className="relative flex flex-col justify-center border-blue-200 pr-2 pl-10 even:border-l sm:pr-4 sm:pl-16 lg:border-l lg:first:border-l-0">
              <dt className="mt-1 text-xs leading-tight text-[#465b84] sm:text-sm">{label}</dt>
              <dd className="order-first text-xl leading-none font-semibold tabular-nums sm:text-2xl">
                <Icon aria-hidden="true" className="absolute top-1/2 left-2 size-6 -translate-y-1/2 text-blue-600 sm:left-4 sm:size-8" />
                {value}
              </dd>
            </div>
          )} />
        </dl>
      </div>
    </section>
  )
}

import { LuBriefcaseBusiness, LuHandshake, LuStar, LuUsers } from 'react-icons/lu'
import SectionReveal from './SectionReveal.jsx'
import { sectionReveal as reveal } from './sectionReveal.js'

const impactStats = [
  { value: '90+', label: 'Projects Completed', Icon: LuBriefcaseBusiness },
  { value: '100+', label: 'Happy Clients', Icon: LuUsers },
  { value: '5.0', label: 'Client Rating', Icon: LuStar },
  { value: '100%', label: 'Client Satisfaction', Icon: LuHandshake },
]

export function ImpactStatItems({ limit = impactStats.length, renderStat }) {
  return impactStats.slice(0, limit).map(renderStat)
}

export default function HomeImpact() {
  return (
    <section
      aria-labelledby="home-impact-heading"
      className="about-section-background relative isolate overflow-hidden px-5 py-14 text-[#102764] sm:px-8 lg:py-20"
    >
      <span aria-hidden="true" className="pointer-events-none absolute top-24 left-5 -z-10 h-14 w-20 bg-[radial-gradient(circle,#9dc2ff_1px,transparent_1.5px)] bg-size-[14px_14px]" />
      <div className="mx-auto max-w-7xl">
        <SectionReveal as="header" variants={reveal} custom={{ y: -14 }} className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-4">
            <span aria-hidden="true" className="h-px w-14 bg-linear-to-l from-blue-300 to-transparent sm:w-28" />
            <p className="type-label shrink-0 rounded-full bg-blue-100/70 px-4 py-2 text-blue-700">Our Impact</p>
            <span aria-hidden="true" className="h-px w-14 bg-linear-to-r from-blue-300 to-transparent sm:w-28" />
          </div>
          <h2 id="home-impact-heading" className="type-section mt-4">
            Our Numbers <span className="text-blue-600">Speak</span>
          </h2>
          <p className="type-lead mt-3 text-[#465b84]">
            A record of the projects we’ve delivered and the relationships we’ve built along the way.
          </p>
        </SectionReveal>

        <dl className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {impactStats.map(({ value, label, Icon }, index) => (
            <SectionReveal key={label} variants={reveal} custom={{ y: 22, delay: index * .08 }} className="flex flex-col items-center rounded-3xl border border-white/80 bg-white/65 px-3 py-6 text-center shadow-sm shadow-blue-200/70 sm:px-5 sm:py-8">
              <dt className="mt-2 text-sm font-medium text-[#465b84] sm:text-base">{label}</dt>
              <dd className="order-first flex flex-col items-center gap-3 text-3xl font-semibold tracking-tight tabular-nums sm:text-5xl">
                <span aria-hidden="true" className="grid size-14 place-items-center rounded-2xl bg-blue-100 text-blue-600 sm:size-16">
                  <Icon className="size-7 sm:size-8" />
                </span>
                {value}
              </dd>
            </SectionReveal>
          ))}
        </dl>
      </div>
    </section>
  )
}

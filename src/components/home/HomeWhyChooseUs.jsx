import SectionCornerCircles from './SectionCornerCircles.jsx'
import {
  LuChartNoAxesCombined, LuGem, LuHandshake, LuHeadphones,
  LuLightbulb, LuRocket, LuShieldCheck, LuUsers,
} from 'react-icons/lu'
import { ImpactStatItems } from './HomeImpact.jsx'

const laptopImage = `${import.meta.env.BASE_URL}images/home/laptop.png`

const reasons = [
  { title: 'On-Time Delivery', description: 'Clear milestones and regular progress updates.', Icon: LuRocket },
  { title: 'High Quality Code', description: 'Clean, scalable, and secure code.', Icon: LuShieldCheck },
  { title: 'Expert Team', description: 'Skilled developers, designers, and problem solvers.', Icon: LuUsers },
  { title: 'Ongoing Support', description: 'Help with updates and fixes after launch.', Icon: LuHeadphones },
  { title: 'Innovative Solutions', description: 'Tools built around your business needs.', Icon: LuLightbulb },
  { title: 'Client Success', description: 'Your success is our priority.', Icon: LuChartNoAxesCombined },
]

const callouts = [
  { label: 'Innovative Solutions', Icon: LuGem, position: 'top-[14%] left-1' },
  { label: 'Grow Your Business', Icon: LuChartNoAxesCombined, position: 'top-0 right-[5%]' },
  { label: 'Your Success, Our Priority', Icon: LuHandshake, position: 'right-0 bottom-[15%]' },
]

function FeatureIcon({ Icon }) {
  return (
    <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-100/80 text-blue-600">
      <Icon className="size-5" />
    </span>
  )
}

function LaptopVisual() {
  return (
    <div className="relative mx-auto w-full max-w-xl px-2 py-8 sm:px-4">
      <img
        src={laptopImage}
        alt="Laptop displaying the WebOptics logo"
        width={1536}
        height={1024}
        loading="lazy"
        decoding="async"
        className="h-auto w-full rounded-2xl object-contain shadow-lg shadow-blue-200/60"
      />
      {callouts.map(({ label, Icon, position }) => (
        <div key={label} className={`type-action absolute flex w-32 items-center gap-2 rounded-2xl bg-blue-50/95 p-2 text-xs shadow-lg shadow-blue-200/60 sm:w-40 sm:text-sm ${position}`}>
          <FeatureIcon Icon={Icon} />
          <span>{label}</span>
        </div>
      ))}
    </div>
  )
}

export default function HomeWhyChooseUs() {
  return (
    <section
      aria-labelledby="home-why-heading"
      className="relative isolate overflow-hidden bg-linear-to-br from-[#edf3fd] via-[#eaf1fc] to-blue-100 px-5 pt-14 pb-20 text-[#102764] sm:px-[4.25%] lg:pt-22 lg:pb-28"
    >
      <SectionCornerCircles />

      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="type-label flex items-center gap-2">
              <span aria-hidden="true" className="size-2 rounded-full bg-blue-600" />
              Why Choose Us
              <span aria-hidden="true" className="ml-2 h-px w-12 bg-linear-to-r from-blue-400 to-transparent" />
            </p>
            <h2 id="home-why-heading" className="type-section mt-4">
              Why Choose <span className="block text-blue-600">WebOptics?</span>
            </h2>
            <p className="type-lead mt-4 max-w-[40ch] text-[#465b84]">
              We go beyond coding. Here’s how we help businesses build and grow online.
            </p>

            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {reasons.map(({ title, description, Icon }) => (
                <li key={title} className="flex items-start gap-3 rounded-xl bg-white/65 p-3 shadow-sm shadow-blue-100">
                  <FeatureIcon Icon={Icon} />
                  <div>
                    <h3 className="type-card-title text-base">{title}</h3>
                    <p className="mt-1 text-sm leading-snug text-[#465b84]">{description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <LaptopVisual />
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-y-5 rounded-2xl border border-white/75 bg-white/55 px-3 py-5 shadow-sm shadow-blue-200/70 lg:mt-10 lg:grid-cols-4">
          <ImpactStatItems renderStat={({ value, label, Icon }) => (
            <li key={label} className="flex items-center gap-2 border-blue-200 px-2 even:border-l sm:gap-3 sm:px-4 lg:border-l lg:first:border-l-0">
              <FeatureIcon Icon={Icon} />
              <div>
                <p className="text-xl leading-none font-semibold tracking-tight sm:text-2xl">{value}</p>
                <p className="mt-1 text-xs leading-tight text-[#465b84] sm:text-sm">{label}</p>
              </div>
            </li>
          )} />
        </ul>
      </div>
    </section>
  )
}

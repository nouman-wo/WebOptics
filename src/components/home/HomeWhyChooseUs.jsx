import { motion } from 'framer-motion'
import SectionCornerCircles from './SectionCornerCircles.jsx'
import {
  LuChartNoAxesCombined, LuGem, LuHandshake, LuHeadphones,
  LuLightbulb, LuRocket, LuShieldCheck, LuUsers,
} from 'react-icons/lu'
import SectionReveal from './SectionReveal.jsx'
import { sectionReveal as reveal } from './sectionReveal.js'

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
    <span aria-hidden="true" className="feature-card-icon grid size-10 shrink-0 place-items-center rounded-xl bg-blue-100/80 text-blue-600">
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
      <SectionCornerCircles corners={['top-right', 'bottom-left']} />

      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionReveal as="header">
              <motion.p variants={reveal} custom={{ y: -12 }} className="type-label flex items-center gap-2">
                <span aria-hidden="true" className="size-2 rounded-full bg-blue-600" />
                Why Choose Us
                <span aria-hidden="true" className="ml-2 h-px w-12 bg-linear-to-r from-blue-400 to-transparent" />
              </motion.p>
              <motion.h2 id="home-why-heading" variants={reveal} custom={{ x: -22, y: 0, delay: .08 }} className="type-section mt-4">
                Why Choose <span className="block text-blue-600">WebOptics?</span>
              </motion.h2>
              <motion.p variants={reveal} custom={{ x: 16, y: 0, delay: .16 }} className="type-lead mt-4 max-w-[40ch] text-[#465b84]">
                We go beyond coding. Here’s how we help businesses build and grow online.
              </motion.p>
            </SectionReveal>

            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {reasons.map(({ title, description, Icon }, index) => (
                <SectionReveal as="li" key={title} variants={reveal} custom={{ y: 18, delay: (index % 2) * .1 }} className="section-feature-card flex items-start gap-3 rounded-xl p-3">
                  <FeatureIcon Icon={Icon} />
                  <div>
                    <h3 className="type-card-title text-base">{title}</h3>
                    <p className="mt-1 text-sm leading-snug text-[#465b84]">{description}</p>
                  </div>
                </SectionReveal>
              ))}
            </ul>
          </div>
          <SectionReveal amount={.4} variants={reveal} custom={{ x: 24, y: 6 }}>
            <LaptopVisual />
          </SectionReveal>
        </div>

        <SectionReveal variants={reveal} className="mt-8 flex items-center justify-center gap-4 border-y border-blue-200/75 py-5 text-center sm:gap-6 lg:mt-10">
          <span aria-hidden="true" className="hidden h-px w-16 bg-linear-to-l from-blue-400 to-transparent sm:block" />
          <p className="text-xl leading-tight font-semibold tracking-tight sm:text-3xl">
            Clarity in code, <span className="text-blue-700">brilliance in design.</span>
          </p>
          <span aria-hidden="true" className="hidden h-px w-16 bg-linear-to-r from-blue-400 to-transparent sm:block" />
        </SectionReveal>
      </div>
    </section>
  )
}

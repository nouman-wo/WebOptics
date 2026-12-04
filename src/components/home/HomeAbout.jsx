import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  LuArrowRight, LuCodeXml, LuEye, LuGem, LuHandshake,
  LuShieldCheck, LuTarget,
} from 'react-icons/lu'
import SectionReveal from './SectionReveal.jsx'
import { eyebrowReveal, headerContainer, headingReveal, sectionReveal as reveal, subheadingReveal } from './sectionReveal.js'

const teamImage = `${import.meta.env.BASE_URL}images/home/whoWeAre.png`

const principles = [
  { title: 'Our Mission', description: 'Deliver innovative, reliable solutions that help businesses thrive.', Icon: LuTarget },
  { title: 'Our Vision', description: 'Become a trusted software partner for businesses worldwide.', Icon: LuEye },
  { title: 'Our Values', description: 'Innovation, quality, collaboration, and care for the details.', Icon: LuGem },
  { title: 'Our Commitment', description: 'Stay focused on your goals from the first conversation onward.', Icon: LuShieldCheck },
]

function AboutIcon({ Icon }) {
  return (
    <span aria-hidden="true" className="feature-card-icon grid size-11 shrink-0 place-items-center rounded-full bg-blue-100 text-blue-600">
      <Icon className="size-6" />
    </span>
  )
}

export default function HomeAbout() {
  return (
    <section
      id="who-we-are"
      aria-labelledby="home-about-heading"
      className="about-section-background home-section-spacing relative isolate overflow-hidden text-[#102764]"
    >
      <div className="mx-auto max-w-7xl">
        <div aria-hidden="true" className="absolute top-5 left-5 -z-10 h-14 w-24 bg-[radial-gradient(circle,#9dc2ff_1px,transparent_1.5px)] bg-size-[14px_14px]" />
        <div className="grid items-center gap-10 lg:grid-cols-[.95fr_1.05fr] lg:gap-12">
          <SectionReveal as="header" amount={.35} variants={headerContainer}>
            <motion.div variants={eyebrowReveal} className="flex items-center gap-3">
              <p className="type-label inline-flex items-center gap-2 rounded-full bg-blue-100/80 px-3 py-1.5 text-blue-700">
                <span aria-hidden="true" className="size-2 rounded-full bg-blue-600" />
                About WebOptics
              </p>
              <span aria-hidden="true" className="h-px w-14 bg-linear-to-r from-blue-600 to-transparent" />
            </motion.div>
            <motion.h2 id="home-about-heading" variants={headingReveal} className="type-section mt-3">
              Who We <span className="text-blue-600">Are?</span>
            </motion.h2>
            <motion.p variants={subheadingReveal} className="type-lead mt-3 max-w-[44ch]">
              We’re a team of developers and designers who turn ideas into websites, applications, and custom software. We focus on quality, performance, and the outcomes that matter to your business.
            </motion.p>
            <motion.div variants={subheadingReveal} className="mt-6 flex items-center gap-4">
              <Link
                to="/who-we-are"
                className="action-motion type-action inline-flex min-h-11 shrink-0 items-center gap-3 primary-button px-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
              >
                Learn More <LuArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <span aria-hidden="true" className="h-px w-48 bg-linear-to-r from-blue-600 to-transparent" />
            </motion.div>
          </SectionReveal>

          <SectionReveal amount={.4} className="relative mx-auto w-full max-w-md px-3 sm:px-6">
            <motion.div variants={reveal} custom={{ x: 24, y: 6 }} className="relative rounded-full bg-linear-to-br from-white/70 via-blue-100 to-blue-500/80 p-2 shadow-xl shadow-blue-200/70 sm:p-3">
              <div aria-hidden="true" className="absolute inset-0 rounded-full border border-blue-400/60 border-t-blue-600" />
              <img
                src={teamImage}
                alt="Colleagues collaborating around a table in an office"
                width={1448}
                height={1086}
                loading="lazy"
                decoding="async"
                className="aspect-square w-full rounded-full object-cover"
              />
            </motion.div>
            <motion.div variants={reveal} custom={{ y: -12, delay: .18 }} className="absolute top-[10%] right-0 hidden items-center gap-2 rounded-2xl bg-blue-50/90 p-2.5 text-sm leading-tight font-semibold shadow-lg shadow-blue-200/60 backdrop-blur-sm min-[400px]:flex">
              <AboutIcon Icon={LuCodeXml} />
              <p>Innovative<br />Solutions</p>
            </motion.div>
            <motion.div variants={reveal} custom={{ x: -16, y: 5, delay: .28 }} className="absolute bottom-[21%] left-0 hidden items-center gap-2 rounded-2xl bg-blue-50/90 p-2.5 text-sm leading-tight font-semibold shadow-lg shadow-blue-200/60 backdrop-blur-sm min-[400px]:flex">
              <AboutIcon Icon={LuHandshake} />
              <p>Your Success<br />Our Priority</p>
            </motion.div>
          </SectionReveal>
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
          {principles.map(({ title, description, Icon }, index) => (
            <SectionReveal as="li" key={title} variants={reveal} custom={{ y: 20, delay: index * .09 }} className="section-feature-card flex flex-col items-center rounded-2xl p-5 text-center">
              <AboutIcon Icon={Icon} />
              <h3 className="type-card-title mt-2 text-base">{title}</h3>
              <p className="mt-1 max-w-[25ch] text-sm leading-relaxed text-[#465b84]">{description}</p>
            </SectionReveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

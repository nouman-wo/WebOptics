import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { LuArrowRight, LuGlobe } from 'react-icons/lu'
import { homeHeroImage } from '../../app/siteAssets.js'
import SectionReveal from './SectionReveal.jsx'
import { sectionReveal as reveal } from './sectionReveal.js'

const placeholderPortrait = `${import.meta.env.BASE_URL}images/team/placeholder-suit.jpg`
const profileIcons = [FaGithub, FaLinkedin, LuGlobe]

const members = [
  { name: 'Muhammad Nouman Afzal', role: 'Full Stack Developer' },
  { name: 'Ayesha Khan', role: 'UI/UX Designer' },
  { name: 'Ali Raza', role: 'Backend Developer' },
  { name: 'Sara Ahmed', role: 'Frontend Developer' },
  { name: 'Usman Tariq', role: 'DevOps Engineer' },
]

function TeamMemberCard({ name, role, index }) {
  return (
    <SectionReveal as="li" amount={.4} variants={reveal} custom={{ y: 24, delay: index * .09 }} className="group flex flex-col overflow-hidden rounded-3xl border-2 border-white/85 bg-linear-to-br from-[#f1f6fe] to-[#d8e8fd] text-center shadow-lg shadow-blue-200/55 hover:border-blue-300/70 motion-safe:transition-[translate,border-color,box-shadow] motion-safe:duration-400 motion-safe:hover:-translate-y-1.5">
      <div aria-hidden="true" className="relative isolate grid aspect-[4/5] place-items-center overflow-hidden">
        <span className="absolute top-1/2 left-1/2 -z-10 aspect-square w-[90%] -translate-1/2 rounded-full bg-linear-to-br from-[#e0ecfd] to-[#a6cdfa]" />
        <img src={placeholderPortrait} alt="" width={480} height={720} loading="lazy" decoding="async" className="absolute inset-x-[7%] bottom-0 h-[88%] w-[86%] origin-bottom rounded-t-full object-cover object-top motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
        <span className="absolute top-3 right-3 h-10 w-10 bg-[radial-gradient(circle,#7cb2fa_1.5px,transparent_2px)] bg-size-[10px_10px]" />
        <span
          className="absolute top-2.5 left-3 h-[18px] w-6 bg-size-[3215%_2413%] bg-position-[80.3%_76.4%] [clip-path:polygon(0_3%,29%_3%,40%_44%,33%_4%,64%_4%,72%_42%,70%_23%,75%_9%,86%_0,97%_7%,100%_20%,95%_35%,80%_48%,72%_48%,61%_96%,48%_96%,40%_52%,25%_100%,17%_100%)]"
          style={{ backgroundImage: `url("${homeHeroImage}")` }}
        />
      </div>

      <div className="relative -mt-4 flex flex-1 flex-col items-center rounded-t-3xl bg-[#f7faff] px-2.5 pt-4 pb-3 sm:px-3">
        <h3 className="type-card-title text-base">{name}</h3>
        <p className="mt-1 text-sm leading-tight text-[#526a98]">{role}</p>
        <div aria-hidden="true" className="mt-3 flex w-full items-center justify-center gap-1.5">
          <span className="hidden h-px max-w-10 flex-1 bg-blue-200 sm:block" />
          {profileIcons.map((Icon, index) => (
            <span key={index} className="grid size-7 shrink-0 place-items-center rounded-full bg-blue-100 text-[#102764]">
              <Icon className="size-3.5" />
            </span>
          ))}
          <span className="hidden h-px max-w-10 flex-1 bg-blue-200 sm:block" />
        </div>
      </div>
    </SectionReveal>
  )
}

export default function HomeTeam() {
  return (
    <section
      aria-labelledby="home-team-heading"
      className="about-section-background relative isolate overflow-hidden px-5 py-12 text-[#102764] sm:px-[4.25%] lg:py-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <span className="absolute top-24 left-5 h-14 w-20 bg-[radial-gradient(circle,#9dc2ff_1px,transparent_1.5px)] bg-size-[14px_14px]" />
      </div>

      <div className="mx-auto max-w-7xl">
        <SectionReveal as="header" className="mx-auto max-w-2xl text-center">
          <motion.div variants={reveal} custom={{ y: -12 }} className="flex items-center justify-center gap-4">
            <span aria-hidden="true" className="h-px w-16 bg-linear-to-l from-blue-300 to-transparent sm:w-28" />
            <p className="type-label inline-flex items-center gap-2 rounded-full bg-blue-100/75 px-4 py-1.5 text-blue-700">
              <span aria-hidden="true" className="size-2 rounded-full bg-blue-600" />
              Our Team
            </p>
            <span aria-hidden="true" className="h-px w-16 bg-linear-to-r from-blue-300 to-transparent sm:w-28" />
          </motion.div>
          <motion.h2 id="home-team-heading" variants={reveal} custom={{ x: -20, y: 0, delay: .1 }} className="type-section mt-3">
            Meet Our <span className="text-blue-600">Team</span>
          </motion.h2>
          <motion.p variants={reveal} custom={{ x: 16, y: 0, delay: .2 }} className="type-lead mx-auto mt-2 max-w-[48ch] text-[#465b84]">
            A team of developers, designers, and innovators working together to bring your ideas to life.
          </motion.p>
        </SectionReveal>

        <ul className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {members.map((member, index) => (
            <TeamMemberCard key={member.name} {...member} index={index} />
          ))}
        </ul>
        <p className="mt-3 text-center text-sm text-[#526a98]">Team portraits are placeholders.</p>

        <SectionReveal variants={reveal} className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-linear-to-r from-blue-100/45 to-blue-200/65 p-5 sm:px-7">
          <div>
            <h3 className="type-card-title">Want to work with us?</h3>
            <p className="mt-1 text-sm text-[#465b84]">Tell us what you do and the kind of projects you’d like to work on.</p>
          </div>
          <Link to="/contact" className="action-motion type-action primary-button inline-flex min-h-11 shrink-0 items-center gap-3 px-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">
            Join Our Team <LuArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </SectionReveal>
      </div>
    </section>
  )
}

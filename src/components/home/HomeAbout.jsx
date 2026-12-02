import { Link } from 'react-router-dom'
import {
  LuArrowRight, LuCodeXml, LuEye, LuGem, LuHandshake,
  LuRocket, LuShieldCheck, LuTarget, LuUsers,
} from 'react-icons/lu'

const teamImage = `${import.meta.env.BASE_URL}images/home/whoWeAre.png`

const principles = [
  { title: 'Our Mission', description: 'Deliver innovative, reliable solutions that help businesses thrive.', Icon: LuTarget },
  { title: 'Our Vision', description: 'Become a trusted software partner for businesses worldwide.', Icon: LuEye },
  { title: 'Our Values', description: 'Innovation, quality, collaboration, and care for the details.', Icon: LuGem },
  { title: 'Our Commitment', description: 'Stay focused on your goals from the first conversation onward.', Icon: LuShieldCheck },
]

const stats = [
  { value: '90+', label: 'Projects Completed', Icon: LuRocket },
  { value: '100+', label: 'Happy Clients', Icon: LuUsers },
]

function AboutIcon({ Icon }) {
  return (
    <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-blue-100 text-blue-600">
      <Icon className="size-6" />
    </span>
  )
}

export default function HomeAbout() {
  return (
    <section
      aria-labelledby="home-about-heading"
      className="about-section-background relative isolate overflow-hidden px-5 py-12 text-[#102764] sm:px-[4.25%] lg:py-16"
    >
      <div className="mx-auto max-w-7xl">
        <div aria-hidden="true" className="absolute top-5 left-5 -z-10 h-14 w-24 bg-[radial-gradient(circle,#9dc2ff_1px,transparent_1.5px)] bg-size-[14px_14px]" />
        <div className="grid items-center gap-10 lg:grid-cols-[.95fr_1.05fr] lg:gap-12">
          <header>
            <div className="flex items-center gap-3">
              <p className="type-label inline-flex items-center gap-2 rounded-full bg-blue-100/80 px-3 py-1.5 text-blue-700">
                <span aria-hidden="true" className="size-2 rounded-full bg-blue-600" />
                About WebOptics
              </p>
              <span aria-hidden="true" className="h-px w-14 bg-linear-to-r from-blue-600 to-transparent" />
            </div>
            <h2 id="home-about-heading" className="type-section mt-4">
              Who We <span className="text-blue-600">Are?</span>
            </h2>
            <p className="type-lead mt-4 max-w-[44ch] text-[#465b84]">
              We’re a team of developers and designers who turn ideas into websites, applications, and custom software. We focus on quality, performance, and the outcomes that matter to your business.
            </p>
            <ul className="mt-5 grid max-w-xl gap-3 min-[400px]:grid-cols-2">
              {stats.map(({ value, label, Icon }) => (
                <li key={label} className="flex items-center gap-3 rounded-2xl bg-white/60 p-3 shadow-sm shadow-blue-200">
                  <AboutIcon Icon={Icon} />
                  <div>
                    <p className="text-3xl leading-none font-semibold tracking-tight">{value}</p>
                    <p className="mt-1 text-sm leading-tight">{label}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-center gap-4">
              <Link
                to="/who-we-are"
                className="type-action inline-flex min-h-11 shrink-0 items-center gap-3 rounded-full bg-linear-to-r from-blue-600 to-blue-800 px-5 text-white hover:from-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
              >
                Learn More <LuArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <span aria-hidden="true" className="h-px w-48 bg-linear-to-r from-blue-600 to-transparent" />
            </div>
          </header>

          <div className="relative mx-auto w-full max-w-md px-3 sm:px-6">
            <div className="relative rounded-full bg-linear-to-br from-white/70 via-blue-100 to-blue-500/80 p-2 shadow-xl shadow-blue-200/70 sm:p-3">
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
            </div>
            <div className="absolute top-[10%] right-0 hidden items-center gap-2 rounded-2xl bg-blue-50/90 p-2.5 text-sm leading-tight font-semibold shadow-lg shadow-blue-200/60 backdrop-blur-sm min-[400px]:flex">
              <AboutIcon Icon={LuCodeXml} />
              <p>Innovative<br />Solutions</p>
            </div>
            <div className="absolute bottom-[21%] left-0 hidden items-center gap-2 rounded-2xl bg-blue-50/90 p-2.5 text-sm leading-tight font-semibold shadow-lg shadow-blue-200/60 backdrop-blur-sm min-[400px]:flex">
              <AboutIcon Icon={LuHandshake} />
              <p>Your Success<br />Our Priority</p>
            </div>
          </div>
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
          {principles.map(({ title, description, Icon }) => (
            <li key={title} className="flex flex-col items-center rounded-2xl bg-white/55 p-5 text-center shadow-sm shadow-blue-200/80">
              <AboutIcon Icon={Icon} />
              <h3 className="type-card-title mt-2 text-base">{title}</h3>
              <p className="mt-1 max-w-[25ch] text-sm leading-relaxed text-[#465b84]">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

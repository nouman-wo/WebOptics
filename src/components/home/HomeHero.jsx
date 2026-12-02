import { Link } from 'react-router-dom'
import { LuArrowRight, LuFolderOpen } from 'react-icons/lu'
import { homeHeroImage } from '../../app/siteAssets.js'
import { ImpactStatItems } from './HomeImpact.jsx'

const actionClass = 'action-motion type-action inline-flex min-h-11 items-center gap-2 rounded-full border px-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white'

export default function HomeHero() {
  return (
    <section className="relative isolate flex min-h-svh w-full items-end overflow-hidden bg-slate-950 text-white" aria-labelledby="home-heading">
      <img
        className="absolute inset-0 -z-20 size-full object-cover object-[72%_center] md:object-center"
        src={homeHeroImage}
        alt=""
        fetchPriority="high"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-slate-950/60 via-transparent to-slate-950/80
          md:bg-[linear-gradient(180deg,#02061780,transparent_25%),linear-gradient(90deg,#020617c4,#02061770_38%,transparent_70%)]"
      />
      <div
        className="w-full px-5 pt-48 pb-10 sm:px-8 sm:pb-12 lg:px-[3.25vw] lg:pb-[15svh]
          [@media(min-width:1440px)_and_(min-height:760px)]:pb-[clamp(7rem,28svh,17rem)]
          [@media(min-width:1700px)_and_(min-height:760px)]:pb-[clamp(12rem,32svh,21rem)]"
      >
        <h1 id="home-heading" className="type-display relative max-w-[18ch]">
          <span aria-hidden="true" className="absolute -top-5 left-0 h-0.5 w-14 rounded-full bg-linear-to-r from-sky-300 to-transparent" />
          Software built for <br className="hidden md:block" />
          <span className="bg-linear-to-r from-white via-sky-100 to-sky-300 bg-clip-text text-transparent">growing businesses.</span>
        </h1>
        <p className="mt-5 max-w-[42ch] text-white/90 2xl:max-w-[52ch]">
          WebOptics designs and builds websites, applications, and custom software for the way your team works.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link className={`${actionClass} primary-button border-transparent`} to="/services">
            Explore our services
            <LuArrowRight aria-hidden="true" className="size-4" />
          </Link>
          <Link className={`${actionClass} border-white/45 bg-slate-950/40 text-white backdrop-blur-sm hover:bg-slate-950/70`} to="/projects">
            <LuFolderOpen aria-hidden="true" className="size-4" /> View projects
          </Link>
        </div>

        <dl className="mt-6 flex w-fit max-w-full flex-wrap gap-x-5 gap-y-3 border-t border-white/25 pt-4 sm:gap-x-7">
          <ImpactStatItems limit={2} renderStat={({ value, label, Icon }) => (
            <div key={label} className="hero-stat relative flex flex-col gap-1 pl-10">
              <dt className="text-xs leading-tight text-slate-100 sm:text-sm">{label}</dt>
              <dd className="order-first text-2xl leading-none font-semibold tracking-tight text-white tabular-nums sm:text-3xl">
                <Icon aria-hidden="true" className="absolute top-1/2 left-0 size-8 -translate-y-1/2 rounded-lg border border-sky-200/25 bg-slate-950/30 p-1.5 text-sky-200" />
                {value}
              </dd>
            </div>
          )} />
        </dl>
      </div>
    </section>
  )
}

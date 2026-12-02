import { useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { homeHeroImage } from '../../app/siteAssets.js'
import { siteRoutes } from '../../app/siteRoutes.js'

const links = siteRoutes.filter(({ navigation }) => navigation === 'header')
const primaryPaths = ['/services', '/projects', '/who-we-are', '/team']
const primaryLinks = primaryPaths.flatMap((path) => links.filter((link) => link.path === path))
const pillLink = 'rounded-full px-3 py-2 hover:bg-white/15 aria-[current=page]:bg-white/15'

export default function SiteHeader({ overlay }) {
  const { key } = useLocation()

  return (
    <header className={`z-20 text-white ${overlay ? 'absolute inset-x-0 top-0' : 'relative bg-slate-950'}`}>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 py-5 type-nav sm:px-8 lg:px-[3.25vw] lg:py-7">
        <nav className="col-start-1 row-start-1 hidden w-fit items-center whitespace-nowrap rounded-full bg-slate-950/65 p-1 backdrop-blur-sm lg:flex" aria-label="Featured pages">
          {primaryLinks.map(({ path, label }) => (
            <NavLink key={path} to={path} className={pillLink}>{label}</NavLink>
          ))}
        </nav>
        <Link className="col-start-2 row-start-1 inline-flex items-center gap-2 type-brand" to="/" aria-label="WebOptics home">
          <span
            aria-hidden="true"
            className="block h-6 w-8 shrink-0 sm:h-[27px] sm:w-9 bg-size-[3215%_2413%] bg-position-[80.3%_76.4%] [clip-path:polygon(0_3%,29%_3%,40%_44%,33%_4%,64%_4%,72%_42%,70%_23%,75%_9%,86%_0,97%_7%,100%_20%,95%_35%,80%_48%,72%_48%,61%_96%,48%_96%,40%_52%,25%_100%,17%_100%)]"
            style={{ backgroundImage: `url("${homeHeroImage}")` }}
          />
          WebOptics
        </Link>
        <div className="col-start-3 row-start-1 flex w-fit items-center gap-1 justify-self-end rounded-full bg-slate-950/65 p-1 backdrop-blur-sm">
          <Link className="hidden rounded-full bg-white px-4 py-2 whitespace-nowrap text-slate-950 hover:bg-sky-100 sm:block" to="/contact">Let’s talk</Link>
          <SiteMenu key={key} />
        </div>
      </div>
    </header>
  )
}

function SiteMenu() {
  const [open, setOpen] = useState(false)
  const trigger = useRef(null)

  function handleEscape(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      trigger.current.focus()
    }
  }

  return (
    <div className="relative" onKeyDown={handleEscape}>
      <button
        ref={trigger}
        className="grid size-9 cursor-pointer place-items-center rounded-full hover:bg-white/15 aria-expanded:bg-white/15"
        type="button"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="site-menu-links"
        onClick={() => setOpen((current) => !current)}
      >
        <span className="h-2.5 w-4 border-y-2 border-current" aria-hidden="true" />
      </button>
      <nav id="site-menu-links" className="absolute top-full right-0 mt-3 w-56 rounded-2xl border border-white/15 bg-slate-950 p-1.5 shadow-xl" aria-label="All pages" hidden={!open}>
        <ul>
          {links.map(({ path, label }) => (
            <li key={path}>
              <NavLink to={path} end={path === '/'} className={`block ${pillLink}`}>{label}</NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}

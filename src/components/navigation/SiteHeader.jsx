import { useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { LuArrowRight } from 'react-icons/lu'
import { siteLogo } from '../../app/siteAssets.js'
import { siteRoutes } from '../../app/siteRoutes.js'

const links = siteRoutes.filter(({ navigation, path }) => navigation === 'header' && path !== '/contact')
const pillLink = 'rounded-full px-3 py-2 hover:bg-white/15 aria-[current=page]:bg-white/15'

export default function SiteHeader({ overlay }) {
  const { key } = useLocation()

  return (
    <header className={`z-20 text-white ${overlay ? 'absolute inset-x-0 top-0' : 'relative bg-slate-950'}`}>
      <div className="type-nav relative flex items-center justify-between gap-2 px-4 py-5 sm:px-8 lg:px-[3.25vw] lg:py-7">
        <div>
          <nav className="hidden items-center whitespace-nowrap rounded-full bg-slate-950/70 p-1 backdrop-blur-sm xl:flex" aria-label="Main navigation">
            {links.map(({ path, label }) => (
              <NavLink key={path} to={path} end={path === '/'} className={pillLink}>{label}</NavLink>
            ))}
          </nav>
          <div className="xl:hidden"><SiteMenu key={key} /></div>
        </div>
        <Link className="absolute top-1/2 left-[50vw] -translate-1/2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:max-2xl:left-[calc(50vw+4rem)]" to="/" aria-label="WebOptics home">
          <img src={siteLogo} alt="" className="h-auto w-28 sm:w-50" />
        </Link>
        <Link className="action-motion primary-button type-action inline-flex min-h-11 items-center gap-2 px-3 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-4" to="/contact">
          Let’s talk <LuArrowRight aria-hidden="true" className="hidden size-4 sm:block" />
        </Link>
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
        className="action-motion grid size-11 cursor-pointer place-items-center rounded-full bg-slate-950/70 hover:bg-slate-900 focus-visible:outline-2 focus-visible:outline-white aria-expanded:bg-slate-800"
        type="button"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="site-menu-links"
        onClick={() => setOpen((current) => !current)}
      >
        <span className="h-2.5 w-4 border-y-2 border-current" aria-hidden="true" />
      </button>
      <nav id="site-menu-links" className="absolute top-full left-0 mt-3 w-56 rounded-2xl border border-white/15 bg-slate-950 p-1.5 shadow-xl" aria-label="Main navigation" hidden={!open}>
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

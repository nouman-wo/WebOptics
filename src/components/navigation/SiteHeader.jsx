import { Link, NavLink } from 'react-router-dom'
import { siteRoutes } from '../../app/siteRoutes.js'

const links = siteRoutes.filter(({ navigation }) => navigation === 'header')

export default function SiteHeader() {
  return (
    <header className="border-b border-slate-200">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-3 px-6 py-4">
        <Link to="/" className="text-xl font-bold">WebOptics</Link>
        <nav aria-label="Main navigation">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {links.map(({ path, label }) => (
              <li key={path}>
                <NavLink to={path} end={path === '/'} className={({ isActive }) =>
                  isActive ? 'font-semibold underline underline-offset-4' : 'hover:underline'
                }>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

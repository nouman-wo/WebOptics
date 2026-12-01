import { NavLink } from 'react-router-dom'
import { siteRoutes } from '../../app/siteRoutes.js'

const links = siteRoutes.filter(({ navigation }) => navigation === 'footer')

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200">
      <nav aria-label="Footer navigation" className="mx-auto max-w-6xl px-6 py-4">
        {links.map(({ path, label }) => (
          <NavLink key={path} to={path} className="underline underline-offset-4">
            {label}
          </NavLink>
        ))}
      </nav>
    </footer>
  )
}

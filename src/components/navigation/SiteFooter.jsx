import { Link, useMatch } from 'react-router-dom'
import { LuArrowRight, LuMail, LuSend } from 'react-icons/lu'
import { FaFacebookF, FaGithub, FaLinkedinIn, FaVimeoV, FaYoutube } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { homeHeroImage } from '../../app/siteAssets.js'
import { siteRoutes } from '../../app/siteRoutes.js'

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/who-we-are', label: 'About Us' },
  { to: '/team', label: 'Our Team' },
  { to: '/#faq', label: 'FAQs' },
  { to: '/contact', label: 'Contact Us' },
]

const serviceLinks = [
  { to: '/#web-design', label: 'Web Design & UX' },
  { to: '/#web-development', label: 'Web Development' },
  { to: '/#seo', label: 'SEO Optimization' },
  { to: '/#e-commerce', label: 'E-commerce Solutions' },
  { to: '/#wordpress-speed', label: 'WordPress Optimization' },
  { to: '/#maintenance', label: 'Maintenance & Support' },
]

const legalLinks = siteRoutes.filter(({ navigation }) => navigation === 'footer')
const newsletterUrl = import.meta.env.VITE_NEWSLETTER_FORM_URL
const termsUrl = import.meta.env.VITE_TERMS_URL
const socials = [
  { label: 'Facebook', Icon: FaFacebookF, url: import.meta.env.VITE_FACEBOOK_URL },
  { label: 'X', Icon: FaXTwitter, url: import.meta.env.VITE_X_URL },
  { label: 'LinkedIn', Icon: FaLinkedinIn, url: import.meta.env.VITE_LINKEDIN_URL },
  { label: 'GitHub', Icon: FaGithub, url: import.meta.env.VITE_GITHUB_URL },
  { label: 'YouTube', Icon: FaYoutube, url: import.meta.env.VITE_YOUTUBE_URL },
  { label: 'Vimeo', Icon: FaVimeoV, url: import.meta.env.VITE_VIMEO_URL },
]
const linkClass = 'text-blue-100 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white'
const socialClass = 'grid size-8 place-items-center rounded-full bg-[#193e87] text-white'

function FooterLinks({ title, links }) {
  return (
    <nav aria-label={title}>
      <h2 className="type-card-title text-base">{title}</h2>
      <ul className="mt-3 space-y-1.5 text-sm">
        {links.map(({ to, label }) => (
          <li key={label}>
            <Link to={to} className={`inline-flex items-center gap-2 ${linkClass}`}>
              <LuArrowRight aria-hidden="true" className="size-3 shrink-0" />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default function SiteFooter() {
  const isHome = Boolean(useMatch('/'))

  return (
    <footer className={`relative isolate overflow-hidden bg-[#10214a] text-white ${isHome ? '-mt-4 sm:-mt-6' : ''}`}>
      {isHome && (
        <div aria-hidden="true" className="about-section-background h-19 sm:h-28">
          <svg viewBox="0 -32 1000 152" preserveAspectRatio="none" className="block size-full" focusable="false">
            <defs>
              <linearGradient id="footer-wave-blue">
                <stop stopColor="#b6d2ff" />
                <stop offset="1" stopColor="#3279f6" />
              </linearGradient>
              <linearGradient id="footer-wave-navy" x2="0" y2="1">
                <stop stopColor="#112a64" />
                <stop offset="1" stopColor="#15429a" />
              </linearGradient>
            </defs>
            <path fill="url(#footer-wave-blue)" d="M0 19C175 -12 421 -24 674 -18C858 -14 931 -25 1000 24V120H0Z" />
            <path fill="url(#footer-wave-navy)" d="M0 -2C72 -25 132 -13 212 29C290 51 355 49 468 48V120H0Z" />
            <path fill="#10214a" d="M0 88C85 17 150 23 238 31C368 50 516 39 641 41C829 41 926 54 1000 112V120H0Z" />
          </svg>
        </div>
      )}
      <span aria-hidden="true" className="pointer-events-none absolute -right-20 bottom-14 -z-10 size-36 rounded-full bg-blue-700/35" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-28 -z-10 size-40 rounded-full bg-blue-700/55" />

      <div className="mx-auto grid gap-8 px-5 pt-4 pb-8 sm:grid-cols-2 sm:px-[4.75%] lg:grid-cols-[1.45fr_.8fr_.95fr_1.2fr] lg:gap-[3%]">
        <div>
          <Link to="/" className="type-brand inline-flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            <span
              aria-hidden="true"
              className="block h-6 w-8 bg-size-[3215%_2413%] bg-position-[80.3%_76.4%] [clip-path:polygon(0_3%,29%_3%,40%_44%,33%_4%,64%_4%,72%_42%,70%_23%,75%_9%,86%_0,97%_7%,100%_20%,95%_35%,80%_48%,72%_48%,61%_96%,48%_96%,40%_52%,25%_100%,17%_100%)]"
              style={{ backgroundImage: `url("${homeHeroImage}")` }}
            />
            WebOptics
          </Link>
          <p className="mt-2 text-sm text-blue-100">Innovative solutions. Better tomorrow.</p>
          <p className="mt-3 max-w-[30ch] text-sm text-blue-100">We design, build, and improve websites that help businesses grow and succeed online.</p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Social profiles">
            {socials.map(({ label, Icon, url }) => (
              <li key={label}>
                {url ? (
                  <a href={url} aria-label={label} className={`${socialClass} hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-white`}><Icon aria-hidden="true" className="size-3.5" /></a>
                ) : (
                  <span aria-hidden="true" className={socialClass}><Icon className="size-3.5" /></span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <FooterLinks title="Quick Links" links={quickLinks} />
        <FooterLinks title="Our Services" links={serviceLinks} />

        <div>
          <h2 className="type-card-title text-base">Newsletter</h2>
          <p className="mt-3 max-w-[26ch] text-sm text-blue-100">Subscribe to receive our latest updates and insights.</p>
          <form action={newsletterUrl} method="post" className="mt-4">
            <label htmlFor="footer-email" className="sr-only">Your email address</label>
            <div className="flex min-h-11 items-center gap-2 rounded-full bg-white py-1 pr-1 pl-3 text-slate-900">
              <LuMail aria-hidden="true" className="size-4 shrink-0 text-blue-600" />
              <input id="footer-email" name="email" type="email" autoComplete="email" required disabled={!newsletterUrl} placeholder="Your Email Address" className="w-full min-w-0 rounded-sm bg-transparent text-sm placeholder:text-slate-600 focus-visible:outline-2 focus-visible:outline-blue-600" />
              <button type="submit" aria-label="Subscribe to the newsletter" disabled={!newsletterUrl} className="grid size-9 shrink-0 place-items-center rounded-full bg-blue-600 text-white enabled:cursor-pointer enabled:hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                <LuSend aria-hidden="true" className="size-4" />
              </button>
            </div>
          </form>
          {!newsletterUrl && <p className="sr-only">Newsletter signup is currently unavailable.</p>}
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-6 text-xs text-blue-100 sm:px-[4.75%]">
          <p>© {new Date().getFullYear()} WebOptics. All rights reserved.</p>
          <nav aria-label="Legal and support" className="flex flex-wrap items-center gap-2 sm:border-l sm:border-blue-200/30 sm:pl-5">
            {legalLinks.map(({ path, label }) => (
              <Link key={path} to={path} className={linkClass}>{label}</Link>
            ))}
            <span aria-hidden="true" className="text-blue-300/60">|</span>
            {termsUrl ? <a href={termsUrl} className={linkClass}>Terms &amp; Conditions</a> : <span>Terms &amp; Conditions</span>}
            <span aria-hidden="true" className="text-blue-300/60">|</span>
            <Link to="/contact" className={linkClass}>Support</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}

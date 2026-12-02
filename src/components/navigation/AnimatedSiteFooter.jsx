import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { LuArrowRight } from 'react-icons/lu'
import { FaFacebookF, FaGithub, FaLinkedinIn, FaVimeoV, FaYoutube } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { siteLogo } from '../../app/siteAssets.js'
import SectionReveal from '../home/SectionReveal.jsx'

const aboutLinks = [
  { to: '/who-we-are', label: 'Who We Are' },
  { to: '/team', label: 'Our Team' },
  { to: '/approach', label: 'Our Approach' },
  { to: '/projects', label: 'Projects' },
]

const serviceLinks = [
  { to: '/services#web-design', label: 'Web Design & UX' },
  { to: '/services#web-development', label: 'Web Development' },
  { to: '/services#seo', label: 'SEO Optimization' },
  { to: '/services#e-commerce', label: 'E-commerce Solutions' },
  { to: '/services#maintenance', label: 'Maintenance & Support' },
]

const socialLinks = [
  { label: 'Facebook', Icon: FaFacebookF, url: import.meta.env.VITE_FACEBOOK_URL },
  { label: 'X', Icon: FaXTwitter, url: import.meta.env.VITE_X_URL },
  { label: 'LinkedIn', Icon: FaLinkedinIn, url: import.meta.env.VITE_LINKEDIN_URL },
  { label: 'GitHub', Icon: FaGithub, url: import.meta.env.VITE_GITHUB_URL },
  { label: 'YouTube', Icon: FaYoutube, url: import.meta.env.VITE_YOUTUBE_URL },
  { label: 'Vimeo', Icon: FaVimeoV, url: import.meta.env.VITE_VIMEO_URL },
]

const revealVariants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(4px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

const wordVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.08 } },
}

const letterVariants = {
  hidden: { opacity: 0, y: 28, filter: 'blur(6px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

const letterHover = {
  y: -5,
  color: 'rgba(191, 219, 254, 0.12)',
  textShadow: '0 0 24px rgba(74, 144, 255, 0.45)',
  transition: { type: 'spring', stiffness: 280, damping: 18 },
}

function FooterLinks({ title, links }) {
  return (
    <SectionReveal as="div" variants={revealVariants}>
      <nav aria-label={title}>
        <h2 className="text-sm font-semibold tracking-wide text-white">{title}</h2>
        <ul className="mt-4 space-y-2.5 text-sm">
          {links.map(({ to, label }) => (
            <li key={label}>
              <Link to={to} className="group inline-flex items-center gap-2 text-white/75 transition-colors duration-200 hover:text-white motion-reduce:transition-none">
                <LuArrowRight aria-hidden="true" className="size-3 shrink-0 text-white transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />
                <span>{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </SectionReveal>
  )
}

export default function AnimatedSiteFooter() {
  const reduceMotion = useReducedMotion()

  return (
    <footer className="relative isolate overflow-hidden bg-[#10214a] text-white">

      <div className="mx-auto grid max-w-[1500px] gap-9 px-6 pt-12 pb-10 sm:grid-cols-2 sm:px-10 lg:grid-cols-[1.4fr_.75fr_1.1fr_.9fr] lg:gap-10 lg:px-16 lg:pt-16">
        <SectionReveal as="div" variants={revealVariants}>
          <Link to="/" aria-label="WebOptics home" className="inline-flex rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300">
            <img src={siteLogo} alt="WebOptics" className="h-auto w-40" />
          </Link>
          <p className="mt-4 max-w-[32ch] text-sm leading-6 text-white ">
            Clarity in code. Brilliance in design. We build digital experiences that help businesses move forward.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Social profiles">
            {socialLinks.map(({ label, Icon, url }) => (
              <li key={label}>
                {url ? (
                  <a href={url} aria-label={label} className="grid size-8 place-items-center rounded-full border border-blue-300/15 bg-blue-900/35 text-blue-100 transition duration-200 hover:-translate-y-0.5 hover:border-blue-300/50 hover:bg-blue-600/40 hover:text-white motion-reduce:transition-none">
                    <Icon aria-hidden="true" className="size-3.5" />
                  </a>
                ) : (
                  <span aria-hidden="true" className="grid size-8 place-items-center rounded-full border border-blue-300/15 bg-blue-900/35 text-blue-100 opacity-55"><Icon className="size-3.5" /></span>
                )}
              </li>
            ))}
          </ul>
        </SectionReveal>

        <FooterLinks title="About WebOptics" links={aboutLinks} />
        <FooterLinks title="Our Services" links={serviceLinks} />

        <SectionReveal as="div" variants={revealVariants}>
          <div className="text-sm font-semibold tracking-wide text-white">Let’s Talk</div>
          <p className="mt-4 max-w-[25ch] text-sm leading-6 text-white">
            Have an idea to build or a challenge to solve? Tell us what you’re working on.
          </p>
          <Link to="/contact" className="group mt-4 inline-flex items-center gap-2 text-white transition-colors hover:text-blue-200 motion-reduce:transition-none">
            Start a conversation <LuArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </SectionReveal>
      </div>

      <div className="overflow-hidden border-t border-blue-200/10 bg-gradient-to-b from-blue-900/10 to-transparent px-3 sm:px-8" aria-hidden="true">
        <motion.div
          initial={reduceMotion ? false : 'hidden'}
          animate={reduceMotion ? 'visible' : undefined}
          whileInView={reduceMotion ? undefined : 'visible'}
          viewport={{ once: true, amount: 0.2 }}
          variants={wordVariants}
          className="flex w-full justify-center py-[.22em] [perspective:900px]"
        >
          <span className="flex" aria-hidden="true">
            {'WEBOPTICS'.split('').map((letter, index) => (
              <motion.span
                key={`${letter}-${index}`}
                variants={reduceMotion ? undefined : letterVariants}
                whileHover={reduceMotion ? undefined : letterHover}
                transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                className="shrink-0 text-blue-200/5 [font-size:clamp(2.8rem,15vw,14rem)] font-bold leading-[.88] tracking-[-.075em] [-webkit-text-stroke:1px_rgba(155,193,255,0.48)] drop-shadow-[0_0_30px_rgba(49,112,255,0.18)]"
              >
                {letter}
              </motion.span>
            ))}
          </span>
        </motion.div>
      </div>

      <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-3 border-t border-blue-200/15 px-6 py-5 text-xs text-white sm:px-10 lg:px-16">
        <p>© {new Date().getFullYear()} WebOptics. All rights reserved.</p>
        <nav aria-label="Legal links" className="flex flex-wrap items-center gap-4">
          <Link to="/privacy-policy" className="text-white/75 transition-colors hover:text-white motion-reduce:transition-none">Privacy Policy</Link>
          <Link to="/contact" className="text-white/75 transition-colors hover:text-white motion-reduce:transition-none">Support</Link>
        </nav>
      </div>
    </footer>
  )
}

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from 'framer-motion'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { LuArrowUpRight } from 'react-icons/lu'
import { siteLogo } from '../../app/siteAssets.js'

const navItems = [
  { id: 'home', path: '/', label: 'Home' },
  { id: 'who-we-are', path: '/#who-we-are', label: 'Who We Are' },
  { id: 'services', path: '/#services', label: 'Services' },
  { id: 'projects', path: '/#projects', label: 'Projects' },
  { id: 'approach', path: '/#approach', label: 'Approach' },
  { id: 'team', path: '/#team', label: 'Team' },
]
const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-sky-200'
const MotionLink = motion.create(Link)
const easing = [.22, 1, .36, 1]
const spring = { type: 'spring', stiffness: 380, damping: 34 }

const entrance = {
  hidden: { opacity: 0, y: -8 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: .55, delay, ease: easing },
  }),
}

export default function SiteHeader({ overlay }) {
  const { key, pathname } = useLocation()
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion()
  const [activeId, setActiveId] = useState('home')
  const reveal = { initial: reduceMotion ? false : 'hidden', animate: 'visible', variants: entrance }

  function scrollToSection(event, item, afterScroll) {
    event.preventDefault()
    setActiveId(item.id)
    afterScroll?.()

    if (pathname !== '/') {
      navigate(item.id === 'home' ? '/' : `/#${item.id}`)
      return
    }

    if (item.id === 'home') {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
      if (window.location.hash) {
        window.history.replaceState(null, '', '/')
      }
      return
    }

    const target = document.getElementById(item.id)
    if (target) {
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
      window.history.replaceState(null, '', `/#${item.id}`)
    }
  }

  return (
    <header className={`z-30 px-5 text-white sm:px-8 lg:px-[4.25%] ${overlay ? 'absolute inset-x-0 top-0' : 'relative bg-[#080e22]'}`}>
      <div className="relative mx-auto grid min-h-18 max-w-[100rem] grid-cols-[1fr_auto] items-center gap-2 sm:min-h-22 sm:gap-4 lg:grid-cols-[1fr_auto_1fr]">
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-linear-to-r from-[#91b6ff]/65 via-white/20 to-transparent"
          initial={reduceMotion ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: reduceMotion ? 0 : .9, ease: easing }}
        />

        <motion.div {...reveal} className="justify-self-start">
          <Link to="/" aria-label="WebOptics home" className={`inline-flex rounded-sm ${focusRing}`}>
            <img src={siteLogo} alt="" className="h-auto w-30 sm:w-40" />
          </Link>
        </motion.div>

        <DesktopNav
          activeId={pathname === '/' ? activeId : null}
          onNavigateSection={scrollToSection}
          reduceMotion={reduceMotion}
          reveal={reveal}
        />

        <motion.div {...reveal} custom={.24} className="flex items-center gap-2 justify-self-end">
          <MotionLink
            to="/contact"
            whileHover={reduceMotion ? undefined : { y: -2 }}
            whileTap={reduceMotion ? undefined : { scale: .96 }}
            transition={spring}
            className={`group inline-flex min-h-10 items-center gap-2 rounded-full border border-[#a9c3ff]/35 bg-[#a9c3ff]/8 px-3 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#a9c3ff]/18 sm:pr-1.5 sm:pl-4 ${focusRing}`}
          >
            Let’s talk
            <span className="relative hidden size-7 shrink-0 place-items-center overflow-hidden rounded-full bg-[#c9dbff] text-[#0b1430] sm:grid">
              <LuArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 motion-safe:group-hover:translate-x-5 motion-safe:group-hover:-translate-y-5 motion-reduce:transition-none" />
              <LuArrowUpRight aria-hidden="true" className="absolute size-4 -translate-x-5 translate-y-5 transition-transform duration-300 motion-safe:group-hover:translate-0 motion-reduce:hidden" />
            </span>
          </MotionLink>
          <div className="lg:hidden">
            <SiteMenu key={key} activeId={pathname === '/' ? activeId : null} onNavigateSection={scrollToSection} reduceMotion={reduceMotion} />
          </div>
        </motion.div>
      </div>
    </header>
  )
}

function DesktopNav({ activeId, onNavigateSection, reduceMotion, reveal }) {
  const [hoveredId, setHoveredId] = useState(null)
  const [focusedId, setFocusedId] = useState(null)
  const highlightedId = hoveredId ?? focusedId ?? activeId

  return (
    <nav
      aria-label="Main navigation"
      className="hidden rounded-full border border-white/12 bg-[#101831] p-1 shadow-inner shadow-black/20 lg:block"
      onPointerLeave={() => setHoveredId(null)}
    >
      <ul className="flex items-center gap-0.5 xl:gap-1">
        {navItems.map((item, index) => (
          <motion.li
            key={item.id}
            {...reveal}
            custom={.06 + index * .045}
            onHoverStart={() => setHoveredId(item.id)}
            onHoverEnd={() => setHoveredId((current) => current === item.id ? null : current)}
          >
            <a
              href={item.path}
              onClick={(event) => onNavigateSection(event, item)}
              onFocus={() => setFocusedId(item.id)}
              onBlur={() => setFocusedId(null)}
              aria-current={activeId === item.id ? 'page' : undefined}
              className={`relative isolate block rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors xl:px-3.5 ${highlightedId === item.id ? 'text-white' : 'text-slate-300'} ${focusRing}`}
            >
              {highlightedId === item.id && (
                <motion.span
                  aria-hidden="true"
                  layoutId={reduceMotion ? undefined : 'weboptics-nav-highlight'}
                  transition={spring}
                  className="pointer-events-none absolute inset-0 -z-10 rounded-full border border-[#a9c3ff]/20 bg-linear-to-b from-[#2c406e] to-[#202d4c]"
                />
              )}
              {item.label}
            </a>
          </motion.li>
        ))}
      </ul>
    </nav>
  )
}

function SiteMenu({ activeId, onNavigateSection, reduceMotion }) {
  const [open, setOpen] = useState(false)
  const menu = useRef(null)
  const trigger = useRef(null)

  useEffect(() => {
    if (!open) return

    function closeOnOutsidePress(event) {
      if (!menu.current?.contains(event.target)) setOpen(false)
    }

    document.addEventListener('pointerdown', closeOnOutsidePress)
    return () => document.removeEventListener('pointerdown', closeOnOutsidePress)
  }, [open])

  function handleEscape(event) {
    if (event.key !== 'Escape' || !open) return
    event.stopPropagation()
    setOpen(false)
    trigger.current?.focus()
  }

  return (
    <div ref={menu} className="relative" onKeyDown={handleEscape}>
      <motion.button
        ref={trigger}
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="site-menu-links"
        onClick={() => setOpen((value) => !value)}
        whileTap={reduceMotion ? undefined : { scale: .92 }}
        className={`relative grid size-10 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/5 hover:bg-white/10 aria-expanded:border-[#a9c3ff]/70 ${focusRing}`}
      >
        {[1, -1].map((direction) => (
          <motion.span
            key={direction}
            aria-hidden="true"
            initial={false}
            animate={{ y: open ? 0 : direction * 4, rotate: open ? direction * 45 : 0 }}
            transition={reduceMotion ? { duration: 0 } : spring}
            className="absolute h-0.5 w-4 rounded-full bg-[#c9dbff]"
          />
        ))}
      </motion.button>
      <div id="site-menu-links">
        <AnimatePresence>
          {open && (
            <MobileNav
              activeId={activeId}
              onNavigateSection={onNavigateSection}
              reduceMotion={reduceMotion}
              onNavigate={() => setOpen(false)}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function MobileNav({ activeId, onNavigateSection, reduceMotion, onNavigate }) {
  const present = useIsPresent()

  return (
    <motion.nav
      aria-label="Main navigation"
      inert={!present}
      initial={reduceMotion ? false : { opacity: 0, y: -8, scale: .96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -5, scale: .98 }}
      transition={{ duration: reduceMotion ? 0 : .28, ease: easing }}
      className="absolute top-full right-0 mt-3 w-58 origin-top-right rounded-2xl border border-[#a9c3ff]/25 bg-[#101831] p-2 shadow-2xl shadow-black/35"
    >
      <ul>
        {navItems.map((item, index) => (
          <motion.li
            key={item.id}
            initial={reduceMotion ? false : { opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: reduceMotion ? 0 : .28, delay: reduceMotion ? 0 : .025 * index, ease: easing }}
          >
            <a
              href={item.path}
              onClick={(event) => onNavigateSection(event, item, onNavigate)}
              aria-current={activeId === item.id ? 'page' : undefined}
              className={`flex min-h-10 items-center justify-between gap-3 rounded-xl px-3 text-sm text-slate-200 hover:bg-white/8 aria-[current=page]:bg-[#a9c3ff]/15 aria-[current=page]:text-white ${focusRing}`}
            >
              {item.label}
              <LuArrowUpRight aria-hidden="true" className="size-3.5 text-[#a9c3ff]" />
            </a>
          </motion.li>
        ))}
      </ul>
    </motion.nav>
  )
}

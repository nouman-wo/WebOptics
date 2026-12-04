import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { homeSectionRoutes } from '../app/siteRoutes.js'
import SiteHeader from '../components/navigation/SiteHeader.jsx'
import ScrollToTopProgress from '../components/navigation/ScrollToTopProgress.jsx'
// import SiteFooter from '../components/navigation/SiteFooter.jsx'
import AnimatedSiteFooter from '../components/navigation/AnimatedSiteFooter.jsx'

const fullBleedPaths = new Set([...Object.keys(homeSectionRoutes), '/contact', '/privacy-policy', '/support'])

function PageFallback() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="hero-surface grid min-h-svh place-items-center px-6 text-white"
    >
      <div className="flex flex-col items-center gap-4">
        <span
          aria-hidden="true"
          className="size-10 rounded-full border-2 border-blue-300/25 border-t-blue-400 motion-safe:animate-spin"
        />
        <span className="text-xs font-semibold tracking-[0.18em] text-blue-200/80 uppercase">
          WebOptics
        </span>
      </div>
    </div>
  )
}

export default function RootLayout() {
  const { pathname } = useLocation()
  const normalizedPath = pathname.replace(/\/+$/, '').toLowerCase() || '/'
  const isFullBleed = fullBleedPaths.has(normalizedPath)

  return (
    <div className={`flex min-h-dvh flex-col ${isFullBleed ? 'bg-[#080e22]' : ''}`}>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:p-4">Skip to content</a>
      <div className={isFullBleed ? 'relative isolate w-full flex-1' : 'flex flex-1 flex-col'}>
        <SiteHeader overlay={isFullBleed} />
        <main id="main-content" tabIndex={-1} className={isFullBleed ? undefined : 'mx-auto w-full max-w-6xl flex-1 px-6 py-12'}>
          <Suspense fallback={<PageFallback />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
      {/* <SiteFooter /> */}
      <AnimatedSiteFooter />
      <ScrollToTopProgress />
    </div>
  )
}

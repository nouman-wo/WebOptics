import { Suspense } from 'react'
import { Outlet, useMatch } from 'react-router-dom'
import SiteHeader from '../components/navigation/SiteHeader.jsx'
import ScrollToTopProgress from '../components/navigation/ScrollToTopProgress.jsx'
// import SiteFooter from '../components/navigation/SiteFooter.jsx'
import AnimatedSiteFooter from '../components/navigation/AnimatedSiteFooter.jsx'

export default function RootLayout() {
  const isHome = Boolean(useMatch('/'))

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:p-4">Skip to content</a>
      <div className={isHome ? 'relative isolate w-full' : 'flex flex-1 flex-col'}>
        <SiteHeader overlay={isHome} />
        <main id="main-content" tabIndex={-1} className={isHome ? undefined : 'mx-auto w-full max-w-6xl flex-1 px-6 py-12'}>
          <Suspense fallback={<p role="status">Loading page…</p>}>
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

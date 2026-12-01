import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import SiteHeader from '../components/navigation/SiteHeader.jsx'
import SiteFooter from '../components/navigation/SiteFooter.jsx'

export default function RootLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">
        <Suspense fallback={<p>Loading...</p>}>
          <Outlet />
        </Suspense>
      </main>

      <SiteFooter />
    </div>
  )
}
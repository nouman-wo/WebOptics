import { Route, Routes } from 'react-router-dom'
import { siteRoutes } from './app/siteRoutes.js'
import RootLayout from './layout/RootLayout.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        {siteRoutes.map(({ path, label, Component }) => (
          <Route
            key={path}
            path={path}
            element={
              <>
                <title>{path === '/' ? 'WebOptics | Web Design & Development' : `${label} | WebOptics`}</title>
                <Component />
              </>
            }
          />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

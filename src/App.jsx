import { Route, Routes } from 'react-router-dom'
import { siteRoutes } from './app/siteRoutes.js'
import RootLayout from './layout/RootLayout.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        {siteRoutes.map(({ path, title, description, Component }) => (
          <Route
            key={path}
            path={path}
            element={
              <>
                <title>{title}</title>
                <meta name="description" content={description} />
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

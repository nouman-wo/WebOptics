import { lazy } from 'react'
import Home from '../pages/Home.jsx'

export const siteRoutes = [
  { path: '/', label: 'Home', navigation: 'header', Component: Home },
  { path: '/who-we-are', label: 'Who We Are', navigation: 'header', Component: lazy(() => import('../pages/WhoWeAre.jsx')) },
  { path: '/services', label: 'Services', navigation: 'header', Component: lazy(() => import('../pages/Services.jsx')) },
  { path: '/projects', label: 'Projects', navigation: 'header', Component: lazy(() => import('../pages/Projects.jsx')) },
  { path: '/approach', label: 'Approach', navigation: 'header', Component: lazy(() => import('../pages/Approach.jsx')) },
  { path: '/team', label: 'Team', navigation: 'header', Component: lazy(() => import('../pages/Team.jsx')) },
  { path: '/contact', label: 'Contact', navigation: 'header', Component: lazy(() => import('../pages/Contact.jsx')) },
  { path: '/privacy-policy', label: 'Privacy Policy', navigation: 'footer', Component: lazy(() => import('../pages/PrivacyPolicy.jsx')) },
]

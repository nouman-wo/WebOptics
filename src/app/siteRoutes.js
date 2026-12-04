import Home from '../pages/Home.jsx'
import Contact from '../pages/Contact.jsx'
import PrivacyPolicy from '../pages/PrivacyPolicy.jsx'
import Support from '../pages/Support.jsx'

export const homeSectionRoutes = {
  '/': 'home',
  '/who-we-are': 'who-we-are',
  '/services': 'services',
  '/projects': 'projects',
  '/approach': 'approach',
  '/team': 'team',
}

export const siteRoutes = [
  {
    path: '/',
    label: 'Home',
    navigation: 'header',
    title: 'WebOptics | Web Design & Development',
    description:
      'Clarity in code. Brilliance in design. WebOptics builds custom websites, e-commerce stores, SEO, and digital products that help businesses move forward.',
    Component: Home,
  },
  {
    path: '/who-we-are',
    label: 'Who We Are',
    navigation: 'header',
    title: 'Who We Are | WebOptics',
    description:
      'Meet WebOptics — a team of developers and designers turning ideas into high-performing websites, applications, and custom software.',
    Component: Home,
  },
  {
    path: '/services',
    label: 'Services',
    navigation: 'header',
    title: 'Services | WebOptics',
    description:
      'Explore WebOptics services: Web Design & UX, Web Development, E-commerce, SEO, WordPress speed optimization, and custom plugin development.',
    Component: Home,
  },
  {
    path: '/projects',
    label: 'Projects',
    navigation: 'header',
    title: 'Projects | WebOptics',
    description:
      'Explore featured digital storefronts, custom web platforms, and performance-focused client projects crafted by WebOptics.',
    Component: Home,
  },
  {
    path: '/approach',
    label: 'Approach',
    navigation: 'header',
    title: 'Why Choose WebOptics | Our Approach',
    description:
      'Discover how WebOptics combines on-time delivery, clean code, expert engineering, and ongoing support to help businesses grow.',
    Component: Home,
  },
  {
    path: '/team',
    label: 'Team',
    navigation: 'header',
    title: 'Our Team | WebOptics',
    description:
      'Meet the full-stack engineers, UX designers, and product specialists behind WebOptics.',
    Component: Home,
  },
  {
    path: '/contact',
    label: 'Contact',
    navigation: 'header',
    title: 'Contact | WebOptics',
    description:
      'Start a conversation with WebOptics. Tell us what you want to build or reach us directly via phone, email, or WhatsApp.',
    Component: Contact,
  },
  {
    path: '/privacy-policy',
    label: 'Privacy Policy',
    navigation: 'footer',
    title: 'Privacy Policy | WebOptics',
    description:
      'Read how WebOptics collects, protects, and respects your personal information with complete transparency.',
    Component: PrivacyPolicy,
  },
  {
    path: '/support',
    label: 'Support',
    navigation: 'footer',
    title: 'Support | WebOptics',
    description:
      'Get fast, reliable technical support, WordPress maintenance, and ongoing website care directly from the WebOptics engineering team.',
    Component: Support,
  },
]

import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import HomeHero from '../components/home/HomeHero.jsx'
// import HomeBrandHero from '../components/home/HomeBrandHero.jsx'
import ServicesStack from '../components/services/ServicesStack.jsx'
import FeaturedProjects from '../components/home/FeaturedProjects.jsx'
// import HomeServices from '../components/home/HomeServices.jsx'
import HomeAbout from '../components/home/HomeAbout.jsx'
import HomeWhyChooseUs from '../components/home/HomeWhyChooseUs.jsx'
// import HomeTeam from '../components/home/HomeTeam.jsx'
import TeamCarousel from '../components/home/TeamCarousel.jsx'
// import HomeTestimonials from '../components/home/HomeTestimonials.jsx'
import ScrollTestimonials from '../components/home/ScrollTestimonials.jsx'
// import HomeImpact from '../components/home/HomeImpact.jsx'
import ScrollStats from '../components/home/ScrollStats.jsx'
// import HomeCta from '../components/home/HomeCta.jsx'
import HomeFaq from '../components/home/HomeFaq.jsx'
// import HomeClients from '../components/home/HomeClients.jsx'
import HomeClientsSpiral from '../components/home/HomeClientsSpiral.jsx'

export default function Home() {
  const { hash, key } = useLocation()

  useEffect(() => {
    if (!hash) return

    const target = document.getElementById(hash.slice(1))
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
    target?.focus({ preventScroll: true })
  }, [hash, key])

  return (
    <>
      <HomeHero />
      {/* <HomeBrandHero /> */}
      <ServicesStack />
      {/* <FeaturedProjects /> */}
      {/* <HomeServices /> */}
      <HomeAbout />
      <HomeWhyChooseUs />
      {/* <HomeTeam /> */}
      <TeamCarousel>
        {/* <HomeTestimonials /> */}
        <ScrollTestimonials />
      </TeamCarousel>
      {/* <HomeImpact /> */}
      <ScrollStats />
      {/* <HomeCta /> */}
            <FeaturedProjects />

      {/* <HomeClients /> */}
      <HomeClientsSpiral />
            <HomeFaq />

    </>
  )
}

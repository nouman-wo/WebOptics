import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import HomeHero from '../components/home/HomeHero.jsx'
import HomeServices from '../components/home/HomeServices.jsx'
import HomeAbout from '../components/home/HomeAbout.jsx'
import HomeWhyChooseUs from '../components/home/HomeWhyChooseUs.jsx'
import HomeTeam from '../components/home/HomeTeam.jsx'
import HomeTestimonials from '../components/home/HomeTestimonials.jsx'
import HomeImpact from '../components/home/HomeImpact.jsx'
import HomeCta from '../components/home/HomeCta.jsx'
import HomeFaq from '../components/home/HomeFaq.jsx'
import HomeClients from '../components/home/HomeClients.jsx'

export default function Home() {
  const { hash, key } = useLocation()

  useEffect(() => {
    if (!hash) return

    const target = document.getElementById(hash.slice(1))
    target?.scrollIntoView()
    target?.focus({ preventScroll: true })
  }, [hash, key])

  return (
    <>
      <HomeHero />
      <HomeServices />
      <HomeAbout />
      <HomeWhyChooseUs />
      <HomeTeam />
      <HomeTestimonials />
      <HomeImpact />
      <HomeCta />
      <HomeFaq />
      <HomeClients />
    </>
  )
}

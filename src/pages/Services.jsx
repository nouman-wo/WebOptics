import ServicesHero from '../components/services/ServicesHero.jsx'
import ServicesList from '../components/services/ServicesList.jsx'
import ServicesStack from '../components/services/ServicesStack.jsx'
import ServicesCta from '../components/services/ServicesCta.jsx'

export default function Services() {
  return (
    <>
      <ServicesHero />
      <ServicesList />
      <ServicesStack />
      <ServicesCta />
    </>
  )
}

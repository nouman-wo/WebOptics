import { useEffect } from 'react'
import ContactHero from '../components/contact/ContactHero.jsx'
import ContactWorkspace from '../components/contact/ContactWorkspace.jsx'

export default function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <ContactHero />
      <ContactWorkspace />
    </>
  )
}

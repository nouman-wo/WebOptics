import { useEffect } from 'react'
import PrivacyPolicyHero from '../components/privacyPolicy/PrivacyPolicyHero.jsx'
import PrivacyPolicyContent from '../components/privacyPolicy/PrivacyPolicyContent.jsx'

export default function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <PrivacyPolicyHero />
      <PrivacyPolicyContent />
    </>
  )
}

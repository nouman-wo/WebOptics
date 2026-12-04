import { useEffect } from 'react'
import SectionCornerCircles from '../components/home/SectionCornerCircles.jsx'
import SupportHero from '../components/support/SupportHero.jsx'
import SupportPillars from '../components/support/SupportPillars.jsx'
import SupportTicketWorkspace from '../components/support/SupportTicketWorkspace.jsx'
import SupportFaqs from '../components/support/SupportFaqs.jsx'

export default function Support() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <SupportHero />
      <section className="about-section-background home-section-spacing relative isolate overflow-x-clip text-[#102764]">
        <SectionCornerCircles corners={['top-right', 'bottom-left']} />
        <div className="mx-auto max-w-7xl space-y-16">
          <SupportPillars />
          <SupportTicketWorkspace />
          <SupportFaqs />
        </div>
      </section>
    </>
  )
}

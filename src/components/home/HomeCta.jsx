import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { LuArrowRight, LuSend, LuZap } from 'react-icons/lu'
import SectionCornerCircles from './SectionCornerCircles.jsx'
import SectionReveal from './SectionReveal.jsx'
import { sectionReveal as reveal } from './sectionReveal.js'

const rocketImage = `${import.meta.env.BASE_URL}images/home/rocket.png`

export default function HomeCta() {
  return (
    <section aria-labelledby="home-cta-heading" className="about-section-background relative isolate overflow-hidden px-5 py-12 text-[#102764] sm:px-8 lg:py-20">
      <SectionCornerCircles corners={['top-right', 'bottom-left']} />
      <div className="relative mx-auto max-w-7xl">
        <SectionReveal className="lg:max-w-[55%]">
          <motion.p variants={reveal} custom={{ y: -12 }} className="type-label inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-blue-700">
            <LuZap aria-hidden="true" className="size-4 fill-current" />
            Let’s Grow Together
          </motion.p>
          <motion.h2 id="home-cta-heading" variants={reveal} custom={{ x: -20, y: 0, delay: .09 }} className="type-section mt-4 xl:text-6xl">
            Ready to Build Something <span className="text-blue-600">Amazing?</span>
          </motion.h2>
          <motion.p variants={reveal} custom={{ delay: .17 }} className="type-lead mt-5 max-w-[43ch] text-[#465b84]">
            Tell us what you want to build. We’ll help you turn your idea into a website, app, or custom software that works for your business.
          </motion.p>
          <motion.div variants={reveal} custom={{ delay: .25 }} className="mt-6 flex flex-wrap items-center gap-3 sm:gap-5">
            <Link to="/contact" className="action-motion type-action inline-flex min-h-12 items-center gap-2 primary-button px-5 shadow-md shadow-blue-300/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">
              <LuSend aria-hidden="true" className="size-4" />
              Get in Touch
            </Link>
            <Link to="/projects" className="action-motion type-action inline-flex min-h-12 items-center gap-2 rounded-full px-3 text-[#102764] hover:bg-white/65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">
              <span className="grid size-9 place-items-center rounded-full bg-blue-100 text-blue-700">
                <LuArrowRight aria-hidden="true" className="size-4" />
              </span>
              View Our Work
            </Link>
          </motion.div>
        </SectionReveal>

        <SectionReveal amount={.35} variants={reveal} custom={{ x: 24, y: 14 }} className="mt-7 lg:absolute lg:top-1/2 lg:-right-8 lg:-z-10 lg:mt-0 lg:w-[62%] lg:-translate-y-1/2">
          <img src={rocketImage} alt="" width={1536} height={1024} loading="lazy" decoding="async" className="w-full rounded-2xl lg:rounded-none lg:[mask-image:radial-gradient(ellipse_at_64%_48%,black_35%,transparent_76%)]" />
        </SectionReveal>

      </div>
    </section>
  )
}

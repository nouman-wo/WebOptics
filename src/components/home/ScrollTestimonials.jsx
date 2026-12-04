import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { LuStar } from 'react-icons/lu'
import { reviews } from './clientReviews.js'

import SectionCornerCircles from './SectionCornerCircles.jsx'

const scrollReviews = [
  ...reviews,
  { name: 'Sample review', service: 'Website redesign', initials: 'UX', quote: 'The new navigation makes it easy for visitors to find our services, especially on a phone.' },
  { name: 'Sample review', service: 'E-commerce', initials: 'EC', quote: 'Our customers can choose a product and check out in fewer steps. The handover made managing the store straightforward.' },
  { name: 'Sample review', service: 'Website support', initials: 'WS', quote: 'We know who to call when a page needs attention. The team explains each fix in language we understand.' },
]

const tiltSpring = { stiffness: 220, damping: 26 }

function ClientQuote({ review, index }) {
  const card = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: card, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], index % 2 ? [12, -12] : [8, -8])
  const rotateX = useSpring(0, tiltSpring)
  const rotateY = useSpring(0, tiltSpring)

  function followPointer(event) {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    rotateX.set((0.5 - (event.clientY - rect.top) / rect.height) * 8)
    rotateY.set(((event.clientX - rect.left) / rect.width - 0.5) * 10)
  }

  function resetTilt() {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <div ref={card} className={index % 2 ? 'md:col-start-3 md:translate-y-4' : 'md:col-start-1'}>
      <motion.div
        style={reduceMotion ? undefined : { y }}
        onPointerMove={followPointer}
        onPointerLeave={resetTilt}
        onPointerCancel={resetTilt}
        className="group grid h-full perspective-[900px]"
      >
        <motion.figure
          style={reduceMotion ? undefined : { rotateX, rotateY }}
          className="relative flex flex-col rounded-3xl border border-sky-200/15 bg-linear-to-b from-[#101c27] to-[#092537] p-6 text-white shadow-xl shadow-black/15 transition-[border-color,box-shadow] duration-300 group-hover:border-sky-300/50 group-hover:shadow-blue-950/30 motion-reduce:transition-none lg:p-9"
        >
          <span aria-hidden="true" className="absolute inset-x-12 top-0 h-px bg-linear-to-r from-transparent via-sky-400/70 to-transparent" />
          <div role="img" aria-label="5 out of 5 stars" className="flex gap-1 text-amber-300">
            {Array.from({ length: 5 }, (_, star) => <LuStar key={star} aria-hidden="true" className="size-4 fill-current" />)}
          </div>
          <blockquote className="mt-5 text-lg leading-relaxed tracking-tight text-slate-100">“{review.quote}”</blockquote>
          <figcaption className="mt-auto flex items-center pt-6 gap-3">
            <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-sky-200/10 text-sm font-semibold text-sky-200">{review.initials}</span>
            <div>
              <p className="font-semibold">{review.name}</p>
              <p className="text-sm text-slate-300">{review.service ?? [review.role, review.company].join(', ')}</p>
            </div>
          </figcaption>
        </motion.figure>
      </motion.div>
    </div>
  )
}

export default function ScrollTestimonials() {
  return (
    <section aria-labelledby="scroll-reviews-title" className="about-section-background relative isolate px-5 py-16 text-[#102764] sm:px-8 lg:py-24">
      <SectionCornerCircles corners={['top-left', 'bottom-right']} />
      <div className="relative mx-auto grid max-w-7xl auto-rows-fr grid-rows-[auto] gap-y-4 md:grid-rows-none md:grid-cols-[1fr_.85fr_1fr] md:gap-x-6 lg:gap-x-10">
        <header className="mb-4 self-start text-center md:sticky md:top-[20svh] md:col-start-2 md:row-span-3 md:row-start-1">
          <p className="text-xs font-semibold tracking-[.18em] text-blue-700 uppercase">Reviews</p>
          <h2 id="scroll-reviews-title" className="mt-3 text-[clamp(2.5rem,4.8vw,4.5rem)] leading-none font-medium tracking-tight">
            Hear from <em className="block font-normal text-blue-600">our clients</em>
          </h2>
        </header>
        {scrollReviews.map((review, index) => <ClientQuote key={review.service ?? review.name} review={review} index={index} />)}
      </div>
    </section>
  )
}

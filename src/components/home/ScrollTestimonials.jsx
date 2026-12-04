import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { LuStar } from 'react-icons/lu'
import { reviews } from './clientReviews.js'

import SectionReveal from './SectionReveal.jsx'
import { eyebrowReveal, headerContainer, headingReveal } from './sectionReveal.js'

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
    <section aria-labelledby="scroll-reviews-title" className="home-section-spacing relative isolate bg-white text-[#102764]">
      <span aria-hidden="true" className="pointer-events-none absolute top-10 left-6 -z-10 h-20 w-28 bg-[radial-gradient(circle,#9dc2ff_1.5px,transparent_2px)] bg-size-[16px_16px]" />
      <div className="relative mx-auto grid max-w-7xl auto-rows-fr grid-rows-[auto] gap-y-4 md:grid-rows-none md:grid-cols-[1fr_.85fr_1fr] md:gap-x-6 lg:gap-x-10">
        <SectionReveal as="header" amount={.35} variants={headerContainer} className="mb-4 self-start text-center md:sticky md:top-[20svh] md:col-start-2 md:row-span-3 md:row-start-1">
          <motion.p variants={eyebrowReveal} className="inline-flex items-center gap-2.5 rounded-full bg-white/80 px-5 py-2 text-sm font-semibold tracking-wide text-blue-700 shadow-xs shadow-blue-200/60 sm:text-base">
            <span aria-hidden="true" className="size-2.5 rounded-full bg-blue-600" />
            Reviews
          </motion.p>
          <motion.h2 id="scroll-reviews-title" variants={headingReveal} className="type-section mt-3">
            Hear from <span className="block text-blue-600">our clients</span>
          </motion.h2>
        </SectionReveal>
        {scrollReviews.map((review, index) => <ClientQuote key={review.service ?? review.name} review={review} index={index} />)}
      </div>
    </section>
  )
}

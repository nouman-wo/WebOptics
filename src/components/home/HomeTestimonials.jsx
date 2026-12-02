import SectionCornerCircles from './SectionCornerCircles.jsx'
import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  LuCheck, LuChevronLeft, LuChevronRight, LuQuote, LuStar,
} from 'react-icons/lu'
import { ClientNames } from './HomeClients.jsx'
import SectionReveal from './SectionReveal.jsx'
import { sectionReveal as reveal } from './sectionReveal.js'

const reviews = [
  {
    name: 'Sara Khan', role: 'Founder', company: 'DreamStore', initials: 'SK',
    quote: 'Working with WebOptics was a fantastic experience. They delivered our project on time with excellent quality. Highly recommended!',
  },
  {
    name: 'Usman Tariq', role: 'COO', company: 'NextGen', initials: 'UT',
    quote: 'Highly professional team with great communication. WebOptics helped us grow our business online.',
  },
  {
    name: 'Ahmed Raza', role: 'CEO', company: 'TechVision', initials: 'AR',
    quote: 'WebOptics delivered our website beyond expectations. The team is professional, responsive, and truly understands our needs.',
  },
]

const controlClass = 'action-motion grid cursor-pointer size-10 shrink-0 place-items-center rounded-full bg-white/80 text-[#102764] shadow-sm shadow-blue-200 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600'

function ReviewCard({ review, featured, reduceMotion }) {
  return (
    <motion.figure
      layout={reduceMotion ? false : 'position'}
      transition={{ layout: { duration: .45, ease: [.22, 1, .36, 1] } }}
      className={`h-full flex-col rounded-3xl border p-5 motion-safe:transition-[background-color,border-color,box-shadow] motion-safe:duration-500 ${featured
        ? 'flex border-blue-300 bg-white/75 shadow-lg shadow-blue-200/80'
        : 'hidden border-white bg-white/60 shadow-md shadow-blue-100 md:flex'}`}
    >
      <div className="flex items-start justify-between gap-2">
        <LuQuote aria-hidden="true" className={`${featured ? 'size-9 text-blue-500' : 'size-7 text-blue-400'} shrink-0 rotate-180 fill-current stroke-none`} />
        {featured && (
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-2.5 py-1.5 text-xs font-semibold text-white">
            <LuCheck aria-hidden="true" className="size-4 rounded-full bg-white p-0.5 text-blue-700" />
            Trusted Client
          </span>
        )}
      </div>
      <blockquote className={`mt-3 min-h-[4.5rem] flex-1 text-sm leading-relaxed ${featured ? 'text-[#102764]' : 'text-[#465b84]'}`}>
        {review.quote}
      </blockquote>
      <div role="img" aria-label="5 out of 5 stars" className="mt-4 flex gap-0.5 text-amber-400">
        {Array.from({ length: 5 }, (_, index) => (
          <LuStar key={index} aria-hidden="true" className={`${featured ? 'size-5' : 'size-4'} fill-current`} />
        ))}
      </div>
      <figcaption className="mt-4 flex items-center gap-3">
        <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full bg-blue-100 text-sm font-semibold text-blue-800 ${featured ? 'size-12' : 'size-10'}`}>
          {review.initials}
        </span>
        <div>
          <p className="font-semibold leading-tight">{review.name}</p>
          <p className="mt-0.5 text-sm text-[#465b84]">{review.role}, {review.company}</p>
        </div>
      </figcaption>
    </motion.figure>
  )
}

export default function HomeTestimonials() {
  const [activeIndex, setActiveIndex] = useState(0)
  const reduceMotion = useReducedMotion()
  const previousIndex = (activeIndex + reviews.length - 1) % reviews.length
  const nextIndex = (activeIndex + 1) % reviews.length
  const visibleReviews = [previousIndex, activeIndex, nextIndex]

  function handleDragEnd(_, { offset, velocity }) {
    const movement = offset.x + velocity.x * .12
    if (Math.abs(movement) < 65) return
    setActiveIndex(movement < 0 ? nextIndex : previousIndex)
  }

  return (
    <section aria-labelledby="home-testimonials-heading" className="about-section-background relative isolate overflow-hidden from-[#eef3fc] px-4 py-12 text-[#102764] sm:px-8 lg:py-16">
      <SectionCornerCircles corners={['top-left', 'bottom-right']} />

      <div className="mx-auto max-w-7xl">
        <SectionReveal as="header" variants={reveal} custom={{ x: -18, y: 0 }} className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <span aria-hidden="true" className="h-px w-12 bg-linear-to-l from-blue-400 to-transparent sm:w-28" />
            <p className="type-label inline-flex shrink-0 items-center gap-2 rounded-full bg-blue-100/60 px-4 py-2 text-blue-700">
              <span aria-hidden="true" className="size-2.5 rounded-full bg-blue-600" />
              Client Testimonials
            </p>
            <span aria-hidden="true" className="h-px w-12 bg-linear-to-r from-blue-400 to-transparent sm:w-28" />
          </div>
          <h2 id="home-testimonials-heading" className="type-section mt-3">
            What Our Clients <span className="text-blue-600">Say</span>
          </h2>
          <p className="type-lead mx-auto mt-2 max-w-[49ch] text-[#465b84]">
            Here’s what our clients have to say about working with WebOptics.
          </p>
        </SectionReveal>

        <SectionReveal variants={reveal} className="mt-7 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 sm:gap-4">
          <button type="button" aria-label="Previous testimonial" className={controlClass} onClick={() => setActiveIndex(previousIndex)}>
            <LuChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={reduceMotion ? 0 : .2}
            dragMomentum={false}
            onDragEnd={handleDragEnd}
            className="grid touch-pan-y cursor-grab items-stretch gap-2.5 select-none active:cursor-grabbing md:grid-cols-3"
          >
            {visibleReviews.map((index) => (
              <ReviewCard key={reviews[index].name} review={reviews[index]} featured={index === activeIndex} reduceMotion={reduceMotion} />
            ))}
          </motion.div>
          <button type="button" aria-label="Next testimonial" className={controlClass} onClick={() => setActiveIndex(nextIndex)}>
            <LuChevronRight aria-hidden="true" className="size-5" />
          </button>
        </SectionReveal>

        <p role="status" className="sr-only">Testimonial {activeIndex + 1} of {reviews.length}, {reviews[activeIndex].name}</p>
        <div aria-label="Choose a testimonial" role="group" className="mt-4 flex justify-center">
          {reviews.map(({ name }, index) => (
            <button
              key={name}
              type="button"
              aria-label={`Show testimonial by ${name}`}
              aria-pressed={index === activeIndex}
              onClick={() => setActiveIndex(index)}
              className="action-motion group grid size-7 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-blue-600"
            >
              <span aria-hidden="true" className="size-2.5 rounded-full bg-blue-200 group-aria-pressed:bg-blue-600" />
            </button>
          ))}
        </div>

        <SectionReveal variants={reveal} className="mx-auto mt-6 max-w-6xl rounded-[2rem] border border-blue-200/70 bg-white/50 px-5 py-4 text-center">
          <p className="font-semibold">Trusted by <span className="text-blue-600">100+</span> Happy Clients</p>
          <div className="mt-3"><ClientNames /></div>
        </SectionReveal>
      </div>
    </section>
  )
}

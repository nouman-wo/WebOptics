import { useId, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { LuArrowUp } from 'react-icons/lu'

const radius = 23
const viewBoxSize = 54
const center = viewBoxSize / 2

export default function ScrollToTopProgress() {
  const gradientId = useId()
  const reduceMotion = useReducedMotion()
  const { scrollY, scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  })
  const [visible, setVisible] = useState(false)

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const heroThreshold = Math.max(260, window.innerHeight * 0.45)
    const shouldShow = latest > heroThreshold
    if (shouldShow !== visible) {
      setVisible(shouldShow)
    }
  })

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.72, y: 18, filter: 'blur(6px)' }}
          animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.76, y: 14, filter: 'blur(4px)' }}
          whileHover={reduceMotion ? undefined : { scale: 1.08, y: -3 }}
          whileTap={reduceMotion ? undefined : { scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className="group fixed right-5 bottom-5 z-40 grid size-13 cursor-pointer place-items-center rounded-full bg-[#0d1d42]/92 text-white shadow-[0_14px_34px_rgba(8,18,52,0.42)] backdrop-blur-md hover:bg-[#122758] hover:shadow-[0_18px_40px_rgba(21,81,245,0.42)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500 sm:right-7 sm:bottom-7 sm:size-14"
        >
          <svg
            aria-hidden="true"
            viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
            className="pointer-events-none absolute inset-0 size-full -rotate-90"
          >
            <defs>
              <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#93c5fd" />
                <stop offset="50%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#1551f5" />
              </linearGradient>
            </defs>
            <circle
              cx={center}
              cy={center}
              r={radius}
              fill="none"
              stroke="rgba(147, 197, 253, 0.22)"
              strokeWidth="2.5"
            />
            <motion.circle
              cx={center}
              cy={center}
              r={radius}
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeWidth="3"
              strokeLinecap="round"
              style={{ pathLength: reduceMotion ? scrollYProgress : smoothProgress }}
            />
          </svg>

          <span className="relative grid size-5 place-items-center overflow-hidden">
            <LuArrowUp
              aria-hidden="true"
              className="size-5 text-blue-200 transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-6 motion-safe:group-hover:text-white motion-reduce:transition-none"
            />
            <LuArrowUp
              aria-hidden="true"
              className="absolute size-5 translate-y-6 text-white transition-transform duration-300 ease-out motion-safe:group-hover:translate-y-0 motion-reduce:hidden"
            />
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  )
}

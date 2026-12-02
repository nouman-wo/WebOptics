import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const elements = { details: motion.details, div: motion.div, header: motion.header, li: motion.li }

export default function SectionReveal({ as = 'div', amount = .55, ...props }) {
  const ref = useRef(null)
  const [revealed, setRevealed] = useState(false)
  const revealImmediately = useReducedMotion() || typeof IntersectionObserver === 'undefined'
  const Element = elements[as]

  useEffect(() => {
    if (revealed || revealImmediately) return

    const element = ref.current
    let observer

    function observe() {
      observer?.disconnect()
      const viewportHeight = window.innerHeight
      const bottomInset = Math.round(viewportHeight * .28)
      const visibleHeight = (viewportHeight - bottomInset) * .8
      const threshold = Math.min(amount, visibleHeight / Math.max(1, element.offsetHeight))

      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting || entry.intersectionRatio < threshold) return
        observer.disconnect()
        setRevealed(true)
      }, { rootMargin: `0px 0px -${bottomInset}px 0px`, threshold })

      observer.observe(element)
    }

    observe()
    window.addEventListener('resize', observe)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', observe)
    }
  }, [amount, revealImmediately, revealed])

  return (
    <Element
      {...props}
      ref={ref}
      initial={revealImmediately ? false : 'hidden'}
      animate={revealed || revealImmediately ? 'visible' : 'hidden'}
      onFocusCapture={() => setRevealed(true)}
    />
  )
}

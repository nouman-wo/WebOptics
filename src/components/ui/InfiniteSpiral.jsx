'use client'

import { useEffect, useMemo, useRef } from 'react'

const clamp = (value, min, max) => Math.min(Math.max(value, min), max)
const modulo = (value, divisor) => ((value % divisor) + divisor) % divisor
const smoothstep = (min, max, value) => {
  const x = clamp((value - min) / (max - min || 1), 0, 1)
  return x * x * (3 - 2 * x)
}

const InfiniteSpiral = ({
  items = [],
  speed = 0.55,
  direction = 'up',
  animationMode = 'auto',
  radius = 170,
  cardWidth = 100,
  cardHeight = 100,
  verticalSpacing = 60,
  perspective = 1000,
  cardsPerTurn = 7,
  rotation = 0,
  cardTilt = 0,
  cardRadius = 10,
  centerScale = 1.2,
  edgeFade = 0.3,
  edgeBlur = 6,
  pauseOnHover = true,
  paused = false,
  scrollProgress,
  imageFit = 'cover',
  grayscale = 0,
  showLabel = false,
  onActiveChange,
  onSelect,
  className = '',
}) => {
  const rootRef = useRef(null)
  const cardRefs = useRef([])
  const progressRef = useRef(0)
  const targetProgressRef = useRef(0)
  const autoSpeedRef = useRef(0)
  const hoveredRef = useRef(false)
  const visibleRef = useRef(true)
  const draggingRef = useRef(false)
  const lastPointerYRef = useRef(0)
  const dragMovedRef = useRef(false)
  const activeIndexRef = useRef(-1)
  const onActiveChangeRef = useRef(onActiveChange)

  useEffect(() => {
    onActiveChangeRef.current = onActiveChange
  }, [onActiveChange])

  const normalizedItems = useMemo(
    () =>
      items.map((item, index) =>
        typeof item === 'string'
          ? { src: item, alt: `Spiral image ${index + 1}` }
          : { alt: `Spiral image ${index + 1}`, ...item }
      ),
    [items]
  )

  useEffect(() => {
    const root = rootRef.current
    if (!root || normalizedItems.length === 0) return

    cardRefs.current.length = normalizedItems.length

    let frameId
    let previousTime = performance.now()
    let bounds = root.getBoundingClientRect()
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const scrollEnabled = animationMode === 'scroll' || animationMode === 'all'
    const scrollSpeedMultiplier = Math.max(speed, 0) / 0.55
    let lastScrollY = window.scrollY

    const resizeObserver = new ResizeObserver(() => {
      bounds = root.getBoundingClientRect()
    })
    resizeObserver.observe(root)

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visibleRef.current = entry.isIntersecting
    })
    intersectionObserver.observe(root)

    const handleScroll = () => {
      if (scrollProgress) return
      const nextScrollY = window.scrollY
      const scrollDelta = nextScrollY - lastScrollY
      lastScrollY = nextScrollY
      if (!scrollEnabled || !visibleRef.current || scrollDelta === 0) return
      targetProgressRef.current += clamp(
        (scrollDelta * scrollSpeedMultiplier) / Math.max(verticalSpacing * 2, 1),
        -1.5,
        1.5
      )
    }
    window.addEventListener('scroll', handleScroll, { passive: true })

    const count = normalizedItems.length
    let lastScrollPosition = scrollProgress
      ? clamp((scrollProgress.get() - 0.04) / 0.92, 0, 1) * Math.max(count - 1, 0)
      : 0

    const render = (time) => {
      const delta = Math.min((time - previousTime) / 1000, 0.05)
      previousTime = time

      if (scrollProgress) {
        const raw = scrollProgress.get()
        const fraction = clamp((raw - 0.04) / 0.92, 0, 1)
        const scrollPosition = fraction * Math.max(count - 1, 0)
        const scrollDelta = scrollPosition - lastScrollPosition
        if (Math.abs(scrollDelta) > 0.0001) {
          targetProgressRef.current += scrollDelta
          lastScrollPosition = scrollPosition
        }
      }

      const autoEnabled = animationMode === 'auto' || animationMode === 'all'
      const motionPaused = paused || draggingRef.current || (pauseOnHover && hoveredRef.current)
      const directionMultiplier = direction === 'down' ? -1 : 1
      const desiredAutoSpeed =
        autoEnabled && visibleRef.current && !reducedMotion.matches && !motionPaused
          ? speed * directionMultiplier
          : 0

      const speedBlend = 1 - Math.exp(-delta * 7)
      autoSpeedRef.current += (desiredAutoSpeed - autoSpeedRef.current) * speedBlend
      targetProgressRef.current += autoSpeedRef.current * delta

      const followBlend = 1 - Math.exp(-delta * (draggingRef.current ? 22 : scrollProgress ? 14 : 11))
      progressRef.current += (targetProgressRef.current - progressRef.current) * followBlend

      const half = count / 2
      const width = Math.max(bounds.width, 1)
      const height = Math.max(bounds.height, 1)
      const fit = Math.min(1, width / (cardWidth * 2.55), height / (cardHeight * 2.25))
      const responsiveRadius = Math.min(radius, Math.max(72, width * 0.36)) * fit
      const fadeStart = clamp(1 - edgeFade, 0, 0.98)
      const turnSize = Math.max(cardsPerTurn, 1)

      let closestIndex = 0
      let closestDistance = Infinity

      cardRefs.current.forEach((card, index) => {
        if (!card) return
        const offset = modulo(index - progressRef.current + half, count) - half
        const absOffset = Math.abs(offset)

        if (absOffset < closestDistance) {
          closestDistance = absOffset
          closestIndex = index
        }

        const edge = Math.min(absOffset / Math.max(half, 1), 1)
        const opacity = 1 - smoothstep(fadeStart, 1, edge)
        const focus = 1 - Math.min(absOffset / Math.max(turnSize * 0.65, 1), 1)
        const scale = (1 + (centerScale - 1) * focus) * fit
        const angle = offset * (360 / turnSize) + rotation
        const angleRadians = (angle * Math.PI) / 180
        const x = Math.sin(angleRadians) * responsiveRadius
        const z = Math.cos(angleRadians) * responsiveRadius
        const depthScale = clamp(perspective / Math.max(perspective - z, 1), 0.72, 1.45)
        const visualScale = scale * depthScale
        const depth = (z / Math.max(responsiveRadius, 1) + 1) / 2
        const blur = edgeBlur * smoothstep(0.35, 1, edge)

        card.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${offset * verticalSpacing * fit}px, 0) rotateZ(${cardTilt}deg) scale(${visualScale})`
        card.style.opacity = opacity.toFixed(3)
        card.style.filter = blur > 0.01 ? `blur(${blur.toFixed(2)}px)` : 'none'
        card.style.zIndex = String(Math.round(depth * 100000) + index)
        card.style.pointerEvents = opacity > 0.25 ? 'auto' : 'none'
      })

      if (closestIndex !== activeIndexRef.current) {
        activeIndexRef.current = closestIndex
        onActiveChangeRef.current?.(closestIndex, normalizedItems[closestIndex])
      }

      frameId = requestAnimationFrame(render)
    }

    frameId = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [
    normalizedItems,
    speed,
    direction,
    animationMode,
    radius,
    perspective,
    cardWidth,
    cardHeight,
    verticalSpacing,
    cardsPerTurn,
    rotation,
    cardTilt,
    centerScale,
    edgeFade,
    edgeBlur,
    pauseOnHover,
    paused,
    scrollProgress,
  ])

  const dragEnabled = animationMode === 'drag' || animationMode === 'all'

  const stopDragging = (event) => {
    if (!draggingRef.current) return
    draggingRef.current = false
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    event.currentTarget.style.cursor = dragEnabled ? 'grab' : 'default'
  }

  const focusItem = (index) => {
    const count = normalizedItems.length
    if (count === 0) return
    const half = count / 2
    const offset = modulo(index - progressRef.current + half, count) - half
    targetProgressRef.current = progressRef.current + offset
    onSelect?.(index, normalizedItems[index])
  }

  return (
    <div
      ref={rootRef}
      className={`relative isolate h-full min-h-80 w-full overflow-hidden ${className}`}
      style={{
        perspective: `${perspective}px`,
        '--spiral-width': `${cardWidth}px`,
        '--spiral-height': `${cardHeight}px`,
        '--spiral-radius': `${cardRadius}px`,
        cursor: dragEnabled ? 'grab' : 'default',
        touchAction: dragEnabled ? 'pan-x' : 'auto',
        userSelect: dragEnabled ? 'none' : 'auto',
      }}
      onMouseEnter={() => {
        hoveredRef.current = true
      }}
      onMouseLeave={() => {
        hoveredRef.current = false
      }}
      onPointerDown={(event) => {
        if (!dragEnabled || event.button !== 0) return
        draggingRef.current = true
        dragMovedRef.current = false
        lastPointerYRef.current = event.clientY
        targetProgressRef.current = progressRef.current
        event.currentTarget.setPointerCapture(event.pointerId)
        event.currentTarget.style.cursor = 'grabbing'
      }}
      onPointerMove={(event) => {
        if (!draggingRef.current) return
        const pointerDelta = event.clientY - lastPointerYRef.current
        lastPointerYRef.current = event.clientY
        if (Math.abs(pointerDelta) > 0.5) dragMovedRef.current = true
        targetProgressRef.current -= pointerDelta / Math.max(verticalSpacing, 1)
      }}
      onPointerUp={stopDragging}
      onPointerCancel={stopDragging}
      onClickCapture={(event) => {
        if (!dragMovedRef.current) return
        event.preventDefault()
        event.stopPropagation()
        dragMovedRef.current = false
      }}
    >
      <div
        className="absolute inset-0 [transform-style:preserve-3d]"
        role="list"
        aria-label="Infinite spiral gallery"
      >
        {normalizedItems.map((item, index) => {
          const Card = item.href ? 'a' : 'div'
          return (
            <Card
              key={item.id ?? `${item.src}-${index}`}
              ref={(node) => {
                cardRefs.current[index] = node
              }}
              className="group absolute top-1/2 left-1/2 block h-[var(--spiral-height)] w-[var(--spiral-width)] overflow-hidden rounded-[var(--spiral-radius)] border border-blue-200/35 bg-[#0d1c3d]/80 shadow-[0_16px_40px_rgba(6,14,38,0.45)] ring-1 ring-white/10 [backface-visibility:hidden] [transform-style:preserve-3d] [will-change:transform,opacity,filter] transition-[border-color,box-shadow] duration-300 hover:border-blue-300/80 hover:shadow-[0_20px_48px_rgba(21,81,245,0.35)] motion-reduce:transition-none"
              style={{ width: cardWidth, height: cardHeight, borderRadius: cardRadius }}
              href={item.href}
              target={item.target}
              rel={item.target === '_blank' ? 'noreferrer' : undefined}
              role="listitem"
              aria-label={item.label ?? item.alt}
              onClick={item.href ? undefined : () => focusItem(index)}
            >
              <img
                className="absolute inset-0 block h-full w-full select-none object-center"
                src={item.src}
                alt={item.alt}
                loading={index < 6 ? 'eager' : 'lazy'}
                decoding="async"
                draggable={false}
                style={{
                  width: cardWidth,
                  height: cardHeight,
                  maxWidth: 'none',
                  maxHeight: 'none',
                  objectFit: imageFit,
                  filter: `grayscale(${Math.min(1, Math.max(0, grayscale))})`,
                }}
              />
              {showLabel && item.label && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-[#080e22]/90 via-[#080e22]/55 to-transparent px-2.5 pt-6 pb-2 text-left">
                  <p className="truncate text-[11px] font-semibold tracking-tight text-white">
                    {item.label}
                  </p>
                  {item.category && (
                    <p className="truncate text-[9px] font-medium text-blue-200/85">
                      {item.category}
                    </p>
                  )}
                </div>
              )}
            </Card>
          )
        })}
      </div>
    </div>
  )
}

export default InfiniteSpiral

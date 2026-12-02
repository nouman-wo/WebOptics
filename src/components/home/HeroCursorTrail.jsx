import { useEffect, useRef } from 'react'

const maxParticles = 180
const colors = ['#bdd4ff', '#85b0ff', '#5f91ff', '#c2b6ff']
const pointerQuery = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

export default function HeroCursorTrail() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const surface = canvas.parentElement
    const context = canvas.getContext('2d')
    if (!context) return

    const pointerPreference = window.matchMedia(pointerQuery)
    let frame = 0
    let width = 0
    let height = 0
    let lastPointer = null
    const particles = []

    function resize() {
      const density = Math.min(window.devicePixelRatio || 1, 2)
      width = surface.clientWidth
      height = surface.clientHeight
      canvas.width = Math.ceil(width * density)
      canvas.height = Math.ceil(height * density)
      context.setTransform(density, 0, 0, density, 0, 0)
    }

    function draw(now) {
      frame = 0
      context.clearRect(0, 0, width, height)
      context.shadowColor = '#6d9bff'
      context.shadowBlur = 6

      for (let index = particles.length - 1; index >= 0; index--) {
        const particle = particles[index]
        const age = Math.max(0, now - particle.time)
        const remaining = 1 - age / particle.lifetime

        if (remaining <= 0) {
          particles.splice(index, 1)
          continue
        }

        context.globalAlpha = remaining ** 1.15 * .92
        context.fillStyle = particle.color
        context.beginPath()
        context.arc(
          particle.x + particle.dx * age,
          particle.y + particle.dy * age,
          particle.radius * (.4 + remaining * .6),
          0,
          Math.PI * 2,
        )
        context.fill()
      }

      if (particles.length) frame = window.requestAnimationFrame(draw)
    }

    function emitParticle(x, y, time) {
      particles.push({
        x: x + (Math.random() - .5) * 12,
        y: y + (Math.random() - .5) * 12,
        time,
        dx: (Math.random() - .5) * .045,
        dy: (Math.random() - .55) * .05,
        lifetime: 1500 + Math.random() * 700,
        radius: 1.7 + Math.random() * 2.5,
        color: colors[Math.floor(Math.random() * colors.length)],
      })
    }

    function trackPointer(event) {
      if (event.pointerType !== 'mouse') return

      const { left, top } = canvas.getBoundingClientRect()
      const current = { x: event.clientX - left, y: event.clientY - top, time: performance.now() }
      const previous = lastPointer && current.time - lastPointer.time < 100 ? lastPointer : current
      const dx = current.x - previous.x
      const dy = current.y - previous.y
      const distance = Math.hypot(dx, dy)
      if (previous !== current && distance < 5) return

      const samples = Math.min(20, Math.max(3, Math.ceil(distance / 5)))
      for (let index = 1; index <= samples; index++) {
        emitParticle(previous.x + dx * index / samples, previous.y + dy * index / samples, current.time)
      }
      lastPointer = current
      if (particles.length > maxParticles) particles.splice(0, particles.length - maxParticles)
      if (!frame) frame = window.requestAnimationFrame(draw)
    }

    function resetPointer() {
      lastPointer = null
    }

    function syncPointerPreference() {
      surface.removeEventListener('pointermove', trackPointer)
      if (pointerPreference.matches) {
        resize()
        surface.addEventListener('pointermove', trackPointer, { passive: true })
      } else {
        if (frame) window.cancelAnimationFrame(frame)
        frame = 0
        particles.length = 0
        resetPointer()
        context.clearRect(0, 0, width, height)
      }
    }

    const observer = new ResizeObserver(() => {
      if (pointerPreference.matches) resize()
    })
    observer.observe(surface)
    surface.addEventListener('pointerleave', resetPointer)
    pointerPreference.addEventListener('change', syncPointerPreference)
    syncPointerPreference()

    return () => {
      observer.disconnect()
      surface.removeEventListener('pointerleave', resetPointer)
      pointerPreference.removeEventListener('change', syncPointerPreference)
      surface.removeEventListener('pointermove', trackPointer)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 size-full" />
}

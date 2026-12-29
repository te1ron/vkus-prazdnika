import React, { useEffect, useRef } from 'react'

export default function Snow({ enabled }) {
  const canvas = useRef(null)
  useEffect(() => {
    const surface = canvas.current
    const ctx = surface.getContext('2d')
    let width, height, flakes, frame
    const snowColor = getComputedStyle(surface).color
    let last = performance.now()
    let lastScroll = window.scrollY
    let lastPaint = -1
    let drift = 0

    function resize() {
      lastPaint = -1
      width = surface.clientWidth
      height = surface.clientHeight
      const scale = Math.min(window.devicePixelRatio || 1, 2)
      surface.width = width * scale
      surface.height = height * scale
      ctx.scale(scale, scale)
      flakes = Array.from({ length: Math.ceil(width * height / 7400) }, () => ({
        x: Math.random() * width, y: Math.random() * height,
        depth: Math.random(), phase: Math.random() * Math.PI * 2
      }))
    }

    function draw(now) {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      const scroll = window.scrollY
      // Часть смещения оставляем на следующие кадры, чтобы снег мягко сменил направление.
      drift += scroll - lastScroll
      lastScroll = scroll
      const advance = drift * (1 - Math.exp(-12 * dt))
      drift -= advance
      const offset = Math.min(scroll * 0.24, height * 0.28)
      if (scroll !== lastPaint) document.documentElement.style.setProperty('--shift', -offset + 'px')
      lastPaint = scroll
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = snowColor
      for (const flake of flakes) {
        const { depth, phase } = flake
        flake.y += (18 + depth * 38) * dt - advance * (0.23 + depth * 0.6)
        flake.y = ((flake.y % height) + height) % height
        const x = flake.x + 14 * Math.sin(now / 1700 + phase)
        ctx.globalAlpha = (0.34 + depth * 0.52) * (flake.y > 0.36 * height ? 0.5 : 1)
        ctx.beginPath()
        ctx.arc(x, flake.y, 0.65 + depth ** 3 * 2.4, 0, Math.PI * 2)
        ctx.fill()
      }
      frame = requestAnimationFrame(draw)
    }

    if (!enabled) return
    resize()
    frame = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(frame)
      ctx.clearRect(0, 0, width, height)
      document.documentElement.style.removeProperty('--shift')
    }
  }, [enabled])

  return <canvas aria-hidden="true" ref={canvas} className="snow" />
}

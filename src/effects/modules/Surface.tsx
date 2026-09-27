'use client'
import { useRef, useEffect } from 'react'
type Frame = {
  ctx: CanvasRenderingContext2D
  w: number
  h: number
  x: number
  y: number
  time: number
  tap: number
}
export function Surface({ paused, draw }: { paused: boolean; draw: (frame: Frame) => void }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const el = ref.current!,
      ctx = el.getContext('2d')!
    let id = 0,
      last = 0,
      time = 0,
      tap = 0,
      w = 0,
      h = 0,
      x = 0.5,
      y = 0.5,
      tx = x,
      ty = y
    function point(e: PointerEvent) {
      if (paused) return
      const box = el.getBoundingClientRect()
      tx = (e.clientX - box.left) / box.width
      ty = (e.clientY - box.top) / box.height
      if (e.type === 'pointerdown') {
        tap = time
        x = tx
        y = ty
      }
    }
    function render(now: number) {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0
      last = now
      time += dt
      const k = 1 - Math.exp(-dt * 14)
      x += (tx - x) * k
      y += (ty - y) * k
      ctx.clearRect(0, 0, w, h)
      ctx.save()
      draw({ ctx, w, h, x: x * w, y: y * h, time, tap })
      ctx.restore()
      if (!paused) id = requestAnimationFrame(render)
    }
    function resize() {
      const ratio = Math.min(devicePixelRatio, 1.5)
      w = el.clientWidth
      h = el.clientHeight
      el.width = w * ratio
      el.height = h * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      cancelAnimationFrame(id)
      render(performance.now())
    }
    const observer = new ResizeObserver(resize)
    observer.observe(el)
    el.addEventListener('pointermove', point)
    el.addEventListener('pointerdown', point)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(id)
      el.removeEventListener('pointermove', point)
      el.removeEventListener('pointerdown', point)
    }
  }, [draw, paused])
  return <canvas ref={ref} aria-hidden style={{ width: '100%', height: '100%', display: 'block' }} />
}

const { sin, cos, PI, exp } = Math
function ramp(p: number, start: number, end: number) {
  const t = Math.max(0, Math.min(1, (p - start) / (end - start)))
  return t * t * (3 - 2 * t)
}
const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
export function paintLab(ctx: CanvasRenderingContext2D, p: number, px: number, py: number) {
  const w = ctx.canvas.clientWidth,
    h = ctx.canvas.clientHeight
  ctx.clearRect(0, 0, w, h)
  const depth = ramp(p, 0.06, 0.32),
    round = ramp(p, 0.4, 0.61),
    fade = ramp(p, 0.7, 0.83)
  const n = w < 600 ? 44 : 84,
    m = Math.floor(n * 0.6),
    cell = Math.min(w / n, h / m) * 0.95
  const angle = p * 1.8,
    co = cos(angle),
    si = sin(angle)
  ctx.save()
  ctx.translate(w / 2, h / 2)
  if (fade < 1)
    for (let j = 0; j < m; j++)
      for (let i = 0; i < n; i++) {
        const x = (i - n / 2) * cell,
          y = (j - m / 2) * cell
        const u = (i / n) * 2 * PI + p * 9,
          v = (j / m) * PI * 2
        const z = sin((x / cell) * 0.18 + p * 21) * cos((y / cell) * 0.22 + p * 12) * cell * 6
        const r = (0.31 + 0.125 * cos(v)) * Math.min(h, w)
        let a = (x * co - y * si) * (1 - round) + cos(u) * r * round
        let b =
          ((x * si + y * co) * (1 - depth * 0.48) + depth * z) * (1 - round) +
          (sin(u) * r * cos(4 * p + 2) + sin(v) * h * 0.12) * round
        if (px >= 0) {
          const dx = a - px + w / 2,
            dy = b - py + h / 2
          const force = exp(-(dx * dx + dy * dy) / 10500)
          a += force * dx
          b += force * dy
        }
        ctx.globalAlpha = (1 - fade) * (0.53 + 0.33 * cos(v + p * 7))
        const size = 1.8 + depth * (1 - round) * cell * 0.55
        ctx.fillStyle = '#f2f2f0'
        ctx.fillRect(a, b, size, size)
        if (size > 4) {
          ctx.fillStyle = '#8e96a0'
          ctx.beginPath()
          ctx.moveTo(a, b)
          ctx.lineTo(a + size * 0.45, b - size * 0.45)
          ctx.lineTo(a + size * 1.45, b - size * 0.45)
          ctx.lineTo(a + size, b)
          ctx.fill()
          ctx.fillStyle = '#60666a'
          ctx.beginPath()
          ctx.moveTo(a + size, b)
          ctx.lineTo(a + size * 1.45, b - size * 0.45)
          ctx.lineTo(a + size * 1.45, b + size * 0.55)
          ctx.lineTo(a + size, b + size)
          ctx.fill()
        }
      }
  if (fade > 0) {
    ctx.globalAlpha = fade
    ctx.fillStyle = '#c7ff43'
    const step = Math.max(3, Math.ceil(w / 320))
    for (let x = 0; x < w; x += step)
      for (let y = 0; y < h; y += step) {
        const tx = (x / w) * 10,
          ty = (y / h) * 7
        const value = 0.5 + 0.49 * cos(ty * 2 + 3 * sin(tx + ty + p * 17) + cos(ty + tx * 2))
        if (value > (bayer[((y / step) % 4) * 4 + ((x / step) % 4)] + 0.5) / 16)
          ctx.fillRect(x - w / 2, y - h / 2, step - 1, step - 1)
      }
  }
  ctx.restore()
}

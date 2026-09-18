// Sample rings along an undulating closed path. Twist the elliptical cross section.
export function knot(rows: number, columns: number) {
  const position = new Float32Array(rows * columns * 3)
  const flat = new Float32Array(position.length)
  const { cos, sin, PI } = Math
  let seed = 132
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let j = 0; j < rows; j++) {
    const v = (j / rows) * 2 * PI
    for (let i = 0; i < columns; i++) {
      const k = (j * columns + i) * 3
      const u = (i / columns) * PI * 2
      const twist = 1.5 * u + 0.35 * sin(3 * u) + 0.3
      const fuzz = random() < 0.065 ? random() ** 3 * 0.22 : 0
      const a = (0.32 + 0.075 * cos(3 * u) + fuzz) * cos(v)
      const b = (0.185 + 0.055 * sin(u * 2) + fuzz) * sin(v)
      const r = 0.64 + 0.085 * sin(3 * u - 0.4) + a * cos(twist) - b * sin(twist)
      const z = 0.27 * sin(2 * u + 0.6) + a * sin(twist) + b * cos(twist)
      const x = r * cos(u)
      const y = r * sin(u) * 0.8 - z * 0.6
      position[k] = x * 0.87 - y * 0.49
      position[k + 1] = x * 0.49 + y * 0.87
      position[k + 2] = r * sin(u) * 0.6 + z * 0.8
      flat[k] = (i / columns - 0.5) * 1.75
      flat[k + 1] = (j / rows - 0.5) * 1.17 + 0.08 * cos(3 * u)
      flat[k + 2] = 0
    }
  }
  return { position, flat }
}

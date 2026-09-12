export type Param = { key: string; label: string; help: string } & (
  | { kind: 'range'; min: number; max: number; step: number; initial: number }
  | { kind: 'color'; initial: string }
  | { kind: 'boolean'; initial: boolean }
)
export type Effect = {
  id: string
  slug: string
  title: string
  categories: string[]
  engine: 'DOM' | 'CSS' | 'Canvas' | 'WebGL'
  technologies: string[]
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  dependencies: string[]
  description: string
  steps: string[]
  advice: string
  params: Param[]
}
export type Values = Record<string, string | boolean | number>
export function defaults(effect: Effect): Values {
  return Object.fromEntries(effect.params.map((p) => [p.key, p.initial]))
}
export function href(slug: string) {
  return '/components?effect=' + encodeURIComponent(slug)
}

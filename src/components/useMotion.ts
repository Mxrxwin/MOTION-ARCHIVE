import { useEffect, useState, type RefObject } from 'react'
export function useMotion(ref: RefObject<HTMLElement | null>) {
  const [visible, setVisible] = useState(false)
  const [reduced, setReduced] = useState(true)
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    let here = false
    const update = () => {
      setVisible(here && !document.hidden)
      setReduced(media.matches)
    }
    const observer = new IntersectionObserver(([entry]) => {
      here = entry.isIntersecting
      update()
    })
    observer.observe(ref.current!)
    media.addEventListener('change', update)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      media.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', update)
    }
  }, [ref])
  return { visible, reduced }
}

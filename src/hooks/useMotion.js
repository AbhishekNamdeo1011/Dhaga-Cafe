import { useEffect } from 'react'
import Lenis from 'lenis'
export default function useMotion() {
  useEffect(() => {
    const pref = matchMedia('(prefers-reduced-motion: reduce)')
    let lenis, observer
    function update() {
      lenis?.destroy()
      observer?.disconnect()
      document.documentElement.classList.remove('motion')
      if (pref.matches) return
      lenis = new Lenis({ autoRaf: true, anchors: true, duration: 1.05 })
      document.documentElement.classList.add('motion')
      observer = new IntersectionObserver(
        (entries) =>
          entries.forEach(({ target, isIntersecting }) => {
            if (isIntersecting) {
              target.classList.add('shown')
              observer.unobserve(target)
            }
          }),
        { threshold: 0.08 },
      )
      document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    }
    update()
    pref.addEventListener('change', update)
    return () => {
      lenis?.destroy()
      observer?.disconnect()
      pref.removeEventListener('change', update)
      document.documentElement.classList.remove('motion')
    }
  }, [])
}

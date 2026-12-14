
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function useScrollReveal() {
  const { pathname } = useLocation()

  useEffect(() => {
    let observer

    const timer = setTimeout(() => {
      const elements = document.querySelectorAll('.reveal')

      if (!elements.length) return

      // Reset reveal animation on route change
      elements.forEach((el) => {
        el.classList.remove('visible')
      })

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible')
              observer.unobserve(entry.target)
            }
          })
        },
        {
          threshold: 0.08,
          rootMargin: '0px 0px -20px 0px',
        }
      )

      elements.forEach((el) => {
        observer.observe(el)

        // Immediately reveal elements already in viewport
        const rect = el.getBoundingClientRect()

        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add('visible')
          observer.unobserve(el)
        }
      })
    }, 50)

    return () => {
      clearTimeout(timer)
      observer?.disconnect()
    }
  }, [pathname])
}

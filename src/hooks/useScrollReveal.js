
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function useScrollReveal() {
  const { pathname } = useLocation()

  useEffect(() => {
    // Small delay so new page DOM is painted
    const timer = setTimeout(() => {
      const els = document.querySelectorAll('.reveal')
      if (!els.length) return

      // Reset previous visible state for fresh animation (optional)
      els.forEach((el) => el.classList.remove('visible'))

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible')
              observer.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
      )

      els.forEach((el) => observer.observe(el))

      // Also immediately show elements already in viewport
      els.forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add('visible')
          observer.unobserve(el)
        }
      })

      // Store observer for cleanup
      window.__revealObserver = observer
    }, 50)

    return () => {
      clearTimeout(timer)
      if (window.__revealObserver) {
        window.__revealObserver.disconnect()
        window.__revealObserver = null
      }
    }
  }, [pathname])
}

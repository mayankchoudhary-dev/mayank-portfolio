import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollReveal() {
  const { pathname } = useLocation()

  useEffect(() => {
    const media = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    if (
      media.matches ||
      !('IntersectionObserver' in window)
    ) {
      return
    }

    const registered = new Set()

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return

          entry.target.classList.remove(
            'scroll-reveal-pending'
          )

          entry.target.classList.add(
            'scroll-reveal-visible'
          )

          observer.unobserve(entry.target)
        })
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -20px 0px',
      }
    )

    function registerElements() {
      const elements = document.querySelectorAll(
        'main section .section-title, ' +
        'main section .section-description, ' +
        'main section article, ' +
        'main section [data-scroll-reveal], ' +
        'footer'
      )

      elements.forEach(element => {
        if (registered.has(element)) return

        // Preserve existing Framer Motion animations.
        if (
          element.style.transform ||
          element.style.opacity
        ) {
          return
        }

        // Do not animate content already visible.
        const rect = element.getBoundingClientRect()

        if (
          rect.top < window.innerHeight ||
          rect.height === 0
        ) {
          registered.add(element)
          return
        }

        registered.add(element)

        element.classList.add(
          'scroll-reveal-pending'
        )

        const siblings = element.parentElement
          ? Array.from(element.parentElement.children)
          : []

        const index = siblings.indexOf(element)

        element.style.setProperty(
          '--reveal-delay',
          `${Math.min(Math.max(index, 0), 4) * 80}ms`
        )

        observer.observe(element)
      })
    }

    registerElements()

    const mutationObserver = new MutationObserver(
      registerElements
    )

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    })

    function revealFocusedElement(event) {
      const element = event.target.closest(
        '.scroll-reveal-pending'
      )

      if (!element) return

      element.classList.remove(
        'scroll-reveal-pending'
      )

      observer.unobserve(element)
    }

    document.addEventListener(
      'focusin',
      revealFocusedElement
    )

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()

      document.removeEventListener(
        'focusin',
        revealFocusedElement
      )

      registered.forEach(element => {
        element.classList.remove(
          'scroll-reveal-pending',
          'scroll-reveal-visible'
        )

        element.style.removeProperty(
          '--reveal-delay'
        )
      })
    }
  }, [pathname])

  return null
}

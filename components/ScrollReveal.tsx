'use client'

import { useEffect } from 'react'

/**
 * ScrollReveal — triggers the .reveal CSS animation class via IntersectionObserver.
 * Drop this once in the root layout. It observes every .reveal element on every page.
 * No library dependency. ~20 lines of real code.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            // Once visible, stop observing — no need to toggle back
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -48px 0px',
      }
    )

    // Observe all current .reveal elements
    const attach = () => {
      document.querySelectorAll('.reveal').forEach((el) => {
        // Skip if already visible (e.g. navigating back)
        if (!el.classList.contains('is-visible')) {
          observer.observe(el)
        }
      })
    }

    attach()

    // Re-attach on DOM mutations (dynamic content, route changes in SPA mode)
    const mutationObserver = new MutationObserver(attach)
    mutationObserver.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()
    }
  }, [])

  return null
}

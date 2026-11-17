import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/**
 * Lightweight scroll reveal hook using IntersectionObserver.
 * Triggers once when the element enters the viewport.
 * Respects `prefers-reduced-motion` and falls back gracefully.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  threshold = 0.12,
  rootMargin = '0px 0px -40px 0px'
) {
  const ref = useRef<T | null>(null)
  const prefersReduced = usePrefersReducedMotion()
  const [isVisible, setIsVisible] = useState<boolean>(() => prefersReduced)

  useEffect(() => {
    if (prefersReduced) {
      setIsVisible(true)
      return
    }

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setIsVisible(true)
      return
    }

    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold, rootMargin }
    )

    observer.observe(node)

    return () => {
      observer.disconnect()
    }
  }, [prefersReduced, threshold, rootMargin])

  return { ref, isVisible }
}


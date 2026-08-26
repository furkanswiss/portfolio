import { useEffect, useState } from 'react'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

export function usePrefersReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches
  )

  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION_QUERY)
    const onChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches)
    }

    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  return prefersReducedMotion
}

export type UseTypewriterOptions = {
  typeSpeed?: number
  deleteSpeed?: number
  pauseAfterType?: number
  pauseAfterDelete?: number
}

export type UseTypewriterResult = {
  text: string
  isAnimated: boolean
}

/**
 * Types a phrase character by character, pauses, deletes it, then moves on to
 * the next phrase and loops. Falls back to the first phrase in full when the
 * user prefers reduced motion.
 */
export function useTypewriter(
  phrases: readonly string[],
  {
    typeSpeed = 55,
    deleteSpeed = 28,
    pauseAfterType = 1600,
    pauseAfterDelete = 450,
  }: UseTypewriterOptions = {}
): UseTypewriterResult {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [charCount, setCharCount] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion || phrases.length === 0) {
      return
    }

    const phrase = phrases[phraseIndex] ?? ''
    const isComplete = charCount === phrase.length
    const isCleared = charCount === 0

    let delay: number
    if (isDeleting) {
      delay = isCleared ? pauseAfterDelete : deleteSpeed
    } else {
      delay = isComplete ? pauseAfterType : typeSpeed
    }

    const timeout = window.setTimeout(() => {
      if (!isDeleting) {
        if (isComplete) {
          setIsDeleting(true)
        } else {
          setCharCount((count) => count + 1)
        }
        return
      }

      if (isCleared) {
        setIsDeleting(false)
        setPhraseIndex((index) => (index + 1) % phrases.length)
      } else {
        setCharCount((count) => count - 1)
      }
    }, delay)

    return () => window.clearTimeout(timeout)
  }, [
    charCount,
    deleteSpeed,
    isDeleting,
    pauseAfterDelete,
    pauseAfterType,
    phraseIndex,
    phrases,
    prefersReducedMotion,
    typeSpeed,
  ])

  if (prefersReducedMotion) {
    return { text: phrases[0] ?? '', isAnimated: false }
  }

  return { text: (phrases[phraseIndex] ?? '').slice(0, charCount), isAnimated: true }
}

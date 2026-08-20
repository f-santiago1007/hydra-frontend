import { useEffect, useState } from 'react'
import clsx from 'clsx'

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890'

interface HackerTitleProps {
  text: string
  className?: string
  /** Neon text-shadow on locked letters — reserved for the login title */
  glow?: boolean
  /** Locked-letter color and glow tint. Defaults to the brand green. */
  tone?: 'green' | 'red'
  /** ms between scramble frames */
  scrambleSpeed?: number
  /** ms between each letter locking into place */
  revealInterval?: number
}

function randomChar() {
  return ALPHABET[Math.floor(Math.random() * ALPHABET.length)]
}

/**
 * Texts that have already run their intro animation this session (module
 * state, so it survives client-side route changes but resets on an actual
 * page reload) — keeps the effect a one-time intro instead of replaying it
 * every time the user navigates back to a screen that renders this title.
 */
const playedIntros = new Set<string>()

/**
 * "Matrix decode" title: scrambles random characters, then locks them in
 * one by one with a glow, and stays revealed. Plays once per `text` per
 * session — ported from the classic jQuery scramble-text effect, minus its
 * looping reset.
 */
export function HackerTitle({
  text,
  className,
  glow = false,
  tone = 'green',
  scrambleSpeed = 35,
  revealInterval = 180,
}: HackerTitleProps) {
  const [chars, setChars] = useState<string[]>(() => text.split(''))
  const [lockedCount, setLockedCount] = useState(() => (playedIntros.has(text) ? text.length : 0))

  useEffect(() => {
    if (playedIntros.has(text)) {
      setChars(text.split(''))
      setLockedCount(text.length)
      return
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      playedIntros.add(text)
      setChars(text.split(''))
      setLockedCount(text.length)
      return
    }

    setChars(text.split(''))
    setLockedCount(0)

    let cancelled = false
    let writeTimeout: ReturnType<typeof setTimeout>
    let incTimeout: ReturnType<typeof setTimeout>
    let letterCount = 0
    let finished = false

    // Each updater closes over a value captured *before* setChars is called
    // (startIndex / index below), never the mutable `letterCount` itself —
    // React may apply an updater after a later timer has already advanced
    // `letterCount`, which would otherwise scramble/lock the wrong slot.
    function write() {
      if (cancelled) return
      // Marked here, inside the first surviving timer tick, rather than
      // synchronously in the effect body — Strict Mode's dev-only throwaway
      // mount/cleanup/mount would otherwise mark `text` as played during the
      // discarded first pass, since its cleanup only cancels timers and
      // can't undo a synchronous side effect from the setup body.
      playedIntros.add(text)
      const startIndex = letterCount
      const randomized = Array.from({ length: text.length - startIndex }, randomChar)
      setChars((prev) => {
        const next = [...prev]
        for (let i = startIndex; i < text.length; i++) {
          next[i] = randomized[i - startIndex]
        }
        return next
      })
      if (!finished) writeTimeout = setTimeout(write, scrambleSpeed)
    }

    function inc() {
      if (cancelled) return
      const index = letterCount
      setChars((prev) => {
        const next = [...prev]
        next[index] = text[index]
        return next
      })
      letterCount++
      setLockedCount(letterCount)
      if (letterCount >= text.length) {
        finished = true
      } else {
        incTimeout = setTimeout(inc, revealInterval)
      }
    }

    writeTimeout = setTimeout(write, scrambleSpeed)
    incTimeout = setTimeout(inc, revealInterval)

    return () => {
      cancelled = true
      clearTimeout(writeTimeout)
      clearTimeout(incTimeout)
    }
  }, [text, scrambleSpeed, revealInterval])

  return (
    <span className={className}>
      <span aria-hidden="true">
        {chars.map((c, i) => (
          <span
            key={i}
            className={clsx(
              'transition-colors duration-150',
              i < lockedCount ? (tone === 'red' ? 'text-hidra-red' : 'text-hidra-green') : 'text-hidra-text-dim',
              i < lockedCount && glow && (tone === 'red' ? 'hacker-glow-red' : 'hacker-glow'),
            )}
          >
            {c}
          </span>
        ))}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  )
}

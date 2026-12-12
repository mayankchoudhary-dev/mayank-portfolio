import { useEffect, useState } from 'react'

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'framer-motion'

import { profile } from '../../data/profile'

export default function CinematicIntro() {
  const reducedMotion = useReducedMotion()

  const [visible, setVisible] = useState(() => {
    return !window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
  })

  useEffect(() => {
    if (!visible) return

    const previousOverflow =
      document.body.style.overflow

    document.body.style.overflow = 'hidden'

    const timer = window.setTimeout(
      () => setVisible(false),
      3000
    )

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setVisible(false)
      }
    }

    window.addEventListener(
      'keydown',
      handleKeyDown
    )

    return () => {
      window.clearTimeout(timer)

      document.body.style.overflow =
        previousOverflow

      window.removeEventListener(
        'keydown',
        handleKeyDown
      )
    }
  }, [visible])

  return (
    <AnimatePresence>

      {visible && !reducedMotion && (

        <motion.div
          className="cinematic-intro"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.45 },
          }}
          role="status"
          aria-label="Welcome to Mayank Choudhary's portfolio"
        >

          <div
            className="cinematic-grid"
            aria-hidden="true"
          />

          <div
            className="cinematic-glow"
            aria-hidden="true"
          />

          <motion.div
            className="cinematic-content"
            exit={{
              scale: 1.06,
              opacity: 0,
            }}
          >

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.65,
                filter: 'blur(10px)',
              }}
              animate={{
                opacity: 1,
                scale: 1,
                filter: 'blur(0px)',
              }}
              transition={{
                duration: 0.65,
                ease: 'easeOut',
              }}
              className="cinematic-logo"
            >

              {profile.initials}

            </motion.div>

            <motion.p
              initial={{
                opacity: 0,
                y: 20,
                filter: 'blur(6px)',
              }}
              animate={{
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
              }}
              transition={{
                duration: 0.65,
                delay: 0.55,
              }}
              className="cinematic-name"
            >

              {profile.firstName}{' '}

              <span>
                {profile.lastName}
              </span>

            </motion.p>

            <motion.p
              initial={{
                opacity: 0,
                y: 12,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.5,
                delay: 1.1,
              }}
              className="cinematic-role"
            >

              Data Analyst

            </motion.p>

            <div className="cinematic-progress">

              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: 1.45,
                  delay: 1.3,
                  ease: 'easeInOut',
                }}
                className="cinematic-progress-fill"
              />

            </div>

          </motion.div>

          <button
            type="button"
            onClick={() => setVisible(false)}
            className="cinematic-skip"
          >

            Skip Intro →

          </button>

        </motion.div>

      )}

    </AnimatePresence>
  )
}

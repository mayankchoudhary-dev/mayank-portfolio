import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUp, MessageCircle } from 'lucide-react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    function handleScroll() {
      setShowTop(window.scrollY > 500)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    return () =>
      window.removeEventListener('scroll', handleScroll)
  }, [])

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'instant' : 'smooth',
    })
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3 sm:bottom-7 sm:right-7">

      <AnimatePresence>

        {showTop && (

          <motion.button
            type="button"
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] shadow-lg transition-colors hover:border-brand-orange hover:text-brand-orange"
          >
            <ArrowUp size={21} />
          </motion.button>

        )}

      </AnimatePresence>

      <Link
        to="/contact"
        aria-label="Contact me"
        title="Get In Touch"
        className="flex h-14 w-14 items-center justify-center rounded-full text-[#111827] shadow-xl transition-transform hover:scale-110 motion-reduce:transform-none"
        style={{ background: 'var(--brand-gradient)' }}
      >
        <MessageCircle size={25} />
      </Link>

    </div>
  )
}

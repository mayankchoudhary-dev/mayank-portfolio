import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { BookOpen, CheckCircle2 } from 'lucide-react'

export default function BookCard({ book, index = 0 }) {
  const reducedMotion = useReducedMotion()
  const [failedImage, setFailedImage] = useState(false)

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.3) }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange hover:shadow-xl"
    >

      <div className="relative flex h-[300px] items-center justify-center overflow-hidden border-b border-[var(--border)] bg-[var(--surface-secondary)] p-6">

        {book.image && !failedImage ? (
          <img
            src={book.image}
            alt={`${book.title} by ${book.author}`}
            loading="lazy"
            decoding="async"
            onError={() => setFailedImage(true)}
            className="h-full max-w-full rounded-md object-contain drop-shadow-xl transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-[170px] flex-col items-center justify-center rounded-lg border border-brand-orange/30 bg-[var(--surface)] p-5 text-center shadow-lg">

            <BookOpen
              size={36}
              className="mb-5 text-brand-orange"
              aria-hidden="true"
            />

            <p className="font-display text-lg font-bold">
              {book.title}
            </p>

            <p className="mt-4 text-xs text-[var(--text-muted)]">
              {book.author}
            </p>

          </div>
        )}

      </div>

      <div className="flex flex-1 flex-col p-5">

        <p className="mb-3 font-mono text-xs font-medium uppercase tracking-wider text-brand-orange">
          {book.category}
        </p>

        <h3 className="text-lg font-bold leading-snug">
          {book.title}
        </h3>

        <p className="mt-2 text-sm text-[var(--text-muted)]">
          {book.author}
        </p>

        <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
          {book.description}
        </p>

        {book.reflection && (
          <div className="mt-5 rounded-xl bg-[var(--surface-secondary)] p-4">
            <p className="mb-2 text-xs font-semibold text-brand-orange">
              MY KEY TAKEAWAY
            </p>
            <p className="text-sm leading-relaxed">
              {book.reflection}
            </p>
          </div>
        )}

        <div className="mt-auto pt-5">

          <div className="flex items-center gap-2 border-t border-[var(--border)] pt-4">

            <CheckCircle2
              size={16}
              className={book.status === 'Completed' ? 'text-green-600' : 'text-brand-orange'}
              aria-hidden="true"
            />

            <span className="text-xs font-medium">
              {book.status}
            </span>

          </div>

        </div>

      </div>

    </motion.article>
  )
}

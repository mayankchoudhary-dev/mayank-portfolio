import { BookOpen, Layers, Users } from 'lucide-react'
import { readingStats } from '../../data/books'

export default function ReadingStats() {
  const stats = [
    {
      label: 'Books Read',
      value: readingStats.completed,
      Icon: BookOpen,
    },
    {
      label: 'Reading Categories',
      value: readingStats.categories,
      Icon: Layers,
    },
    {
      label: 'Unique Authors',
      value: readingStats.authors,
      Icon: Users,
    },
  ]

  return (
    <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">

      {stats.map(({ label, value, Icon }) => (

        <div
          key={label}
          className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center transition-colors hover:border-brand-orange"
        >

          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-orange/10 text-brand-orange">

            <Icon size={24} aria-hidden="true" />

          </div>

          <p className="gradient-text font-display text-4xl font-bold">

            {String(value).padStart(2, '0')}

          </p>

          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            {label}
          </p>

        </div>

      ))}

    </div>
  )
}

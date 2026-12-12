import { Link } from 'react-router-dom'
import {
  Trophy,
  Award,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react'

import { achievements } from '../../data/achievements'
import { certifications } from '../../data/certifications'

export default function AchievementsPreview() {
  const items = [
    ...achievements.map(item => ({
      ...item,
      type: 'Achievement',
      Icon: Trophy,
    })),
    ...certifications.map(item => ({
      ...item,
      type: 'Certification',
      Icon: Award,
    })),
  ]

  return (
    <section className="section-padding border-y border-[var(--border)] bg-[var(--surface)]">

      <div className="site-container">

        <div className="mx-auto mb-12 max-w-3xl text-center">

          <p className="mb-3 font-mono text-sm uppercase tracking-widest text-brand-orange">
            Recognition & Learning
          </p>

          <h2 className="section-title">
            Achievements &{' '}
            <span className="gradient-text">
              Certifications
            </span>
          </h2>

          <p className="section-description mx-auto mt-5">
            Professional learning, innovation and
            recognition throughout my journey.
          </p>

        </div>

        <div className="grid gap-6 md:grid-cols-2">

          {items.map(item => {
            const Icon = item.Icon

            return (
              <article
                key={item.type + '-' + item.id}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] transition-all duration-300 hover:border-brand-orange hover:shadow-lg"
              >

                {item.image && (
                  <a
                    href={item.pdf || item.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${item.title}`}
                    className="group relative block overflow-hidden border-b border-[var(--border)] bg-[var(--surface-secondary)]"
                  >

                    <img
                      src={item.image}
                      alt={`Mayank Choudhary — ${item.title}`}
                      loading="lazy"
                      decoding="async"
                      className="h-[280px] w-full object-contain transition-transform duration-500 group-hover:scale-[1.04] sm:h-[340px]"
                    />

                    <span className="absolute bottom-4 right-4 flex items-center gap-2 rounded-lg bg-black/75 px-3 py-2 text-xs text-white">
                      {item.type === 'Achievement'
                        ? 'View Photograph'
                        : 'View Certificate'}

                      <ArrowUpRight size={15} />
                    </span>

                  </a>
                )}

                <div className="flex flex-1 flex-col p-7">

                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-orange/10 text-brand-orange">
                    <Icon size={28} aria-hidden="true" />
                  </div>

                  <p className="mb-3 font-mono text-xs uppercase tracking-widest text-brand-orange">
                    {item.type}
                    {item.year && ` · ${item.year}`}
                  </p>

                  <h3 className="mb-3 text-2xl font-bold">
                    {item.title}
                  </h3>

                  <p className="mb-4 font-semibold">
                    {[
                      item.event,
                      item.issuer,
                      item.platform,
                      item.location,
                    ].filter(Boolean).join(' · ')}
                  </p>

                  <p className="leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>

                  {item.project && (
                    <div className="mt-5 rounded-xl border border-[var(--border)] p-4">

                      <p className="text-xs text-[var(--text-muted)]">
                        Startup Project
                      </p>

                      <p className="mt-1 font-semibold">
                        {item.project}
                      </p>

                    </div>
                  )}

                  {item.issueDate && (
                    <p className="mt-4 text-sm">
                      Issued: {item.issueDate}
                    </p>
                  )}

                  {item.credentialUrl && (
                    <a
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 text-brand-orange"
                    >
                      Verify Credential
                      <ArrowUpRight size={16} />
                    </a>
                  )}

                </div>

              </article>
            )
          })}

        </div>

        <div className="mt-10 text-center">

          <Link
            to="/certifications"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-6 py-3 font-semibold transition-colors hover:border-brand-orange"
          >
            Explore Certifications & Achievements
            <ArrowRight size={18} aria-hidden="true" />
          </Link>

        </div>

      </div>

    </section>
  )
}

import { Link } from 'react-router-dom'
import { BriefcaseBusiness, ArrowRight } from 'lucide-react'
import { experience } from '../../data/experience'

export default function ExperiencePreview() {
  return (
    <section className="section-padding">
      <div className="site-container">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 font-mono text-sm uppercase tracking-widest text-brand-orange">
            My Career Journey
          </p>
          <h2 className="section-title">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-description mx-auto mt-5">
            Practical experience in analytics, business intelligence and data engineering.
          </p>
        </div>

        <div className="relative mx-auto max-w-4xl space-y-8">
          <div className="absolute bottom-0 left-5 top-0 w-px bg-[var(--border)]" aria-hidden="true" />

          {experience.map(item => (
            <article key={item.id} className="relative pl-14">
              <div className="absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-brand-orange">
                <BriefcaseBusiness size={20} aria-hidden="true" />
              </div>

              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-brand-orange">
                <div className="flex flex-wrap justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold">{item.position}</h3>
                    <p className="mt-1 font-semibold text-brand-orange">{item.company}</p>
                  </div>

                  {item.current && (
                    <span className="h-fit rounded-full bg-brand-orange/10 px-3 py-1 text-xs font-semibold text-brand-orange">
                      Current Role
                    </span>
                  )}
                </div>

                <p className="my-4 text-sm text-[var(--text-muted)]">
                  {item.startDate
                    ? [item.startDate, item.current ? 'Present' : item.endDate].filter(Boolean).join(' – ')
                    : item.duration}
                  {item.location && ' · ' + item.location}
                </p>

                <p className="leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>

                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-[var(--text-secondary)]">
                  {(item.responsibilities || []).slice(0, 3).map(text => (
                    <li key={text}>{text}</li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {(item.technologies || []).map(tech => (
                    <span key={tech} className="rounded-lg border border-[var(--border)] px-3 py-2 font-mono text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link to="/experience" className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-6 py-3 font-semibold hover:border-brand-orange">
            View Full Experience <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

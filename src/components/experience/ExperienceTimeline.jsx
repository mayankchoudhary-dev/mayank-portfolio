import { motion, useReducedMotion } from 'framer-motion'
import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  ArrowUpRight,
} from 'lucide-react'

import { experience } from '../../data/experience'

export default function ExperienceTimeline({ compact = false }) {
  const reducedMotion = useReducedMotion()

  return (
    <div className="relative mx-auto max-w-5xl">

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-[15px] top-0 w-[3px] rounded-full md:left-1/2 md:-translate-x-1/2"
        style={{ background: 'var(--brand-gradient)' }}
      />

      <div className="space-y-10">

        {experience.map((item, index) => {

          const isLeft = index % 2 === 0

          const responsibilities = compact
            ? item.responsibilities.slice(0, 3)
            : item.responsibilities

          return (

            <div
              key={item.id}
              className="relative grid pl-12 md:grid-cols-2 md:gap-20 md:pl-0"
            >

              <div
                aria-hidden="true"
                className="absolute left-[7px] top-10 z-10 h-5 w-5 rounded-full border-[3px] border-[var(--background)] md:left-1/2 md:-translate-x-1/2"
                style={{ background: 'var(--brand-gradient)' }}
              />

              <motion.article
                initial={
                  reducedMotion
                    ? false
                    : { opacity: 0, y: 25 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55 }}
                className={`rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-lg transition-shadow hover:shadow-xl ${
                  isLeft
                    ? 'md:col-start-1'
                    : 'md:col-start-2'
                }`}
              >

                <div className="flex items-start gap-4">

                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-[#111827]"
                    style={{ background: 'var(--brand-gradient)' }}
                  >
                    <BriefcaseBusiness size={23} />
                  </div>

                  <div>

                    <h3 className="text-xl font-bold">
                      {item.position}
                    </h3>

                    <p className="mt-1 font-semibold text-brand-orange">
                      {item.company}
                    </p>

                    {item.current && (
                      <span className="mt-2 inline-flex rounded-full bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-600">
                        Current Position
                      </span>
                    )}

                  </div>

                </div>

                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-xs text-[var(--text-muted)]">

                  <span className="inline-flex items-center gap-2">

                    <CalendarDays size={15} />

                    {item.startDate
                      ? `${item.startDate} – ${item.current ? 'Present' : item.endDate || ''}`
                      : item.duration}

                  </span>

                  {item.location && (
                    <span className="inline-flex items-center gap-2">
                      <MapPin size={15} />
                      {item.location}
                    </span>
                  )}

                </div>

                <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>

                <ul className="mt-5 space-y-3">

                  {responsibilities.map((responsibility, i) => (

                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-orange" />
                      {responsibility}
                    </li>

                  ))}

                </ul>

                <div className="mt-6 flex flex-wrap gap-2">

                  {item.technologies.map(technology => (

                    <span
                      key={technology}
                      className="rounded-full bg-[var(--surface-secondary)] px-3 py-1.5 text-xs"
                    >
                      {technology}
                    </span>

                  ))}

                </div>

                {item.companyWebsite && (
                  <a
                    href={item.companyWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-orange"
                  >
                    Company Website
                    <ArrowUpRight size={16} />
                  </a>
                )}

              </motion.article>

            </div>

          )
        })}

      </div>

    </div>
  )
}

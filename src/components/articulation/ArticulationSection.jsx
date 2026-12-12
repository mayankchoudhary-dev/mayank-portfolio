import { motion, useReducedMotion } from 'framer-motion'
import {
  Mic,
  Presentation,
  Lightbulb,
  Users,
  ChartColumn,
  Target,
  ArrowUpRight,
  CalendarDays,
  GraduationCap,
} from 'lucide-react'

import { articulation } from '../../data/articulation'

const iconMap = {
  Mic,
  Presentation,
  Lightbulb,
  Users,
  ChartColumn,
  Target,
}

export default function ArticulationSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="articulation"
      className="section-padding"
    >
      <div className="site-container">

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-orange/20 bg-brand-orange/10 px-4 py-2 text-sm font-semibold text-brand-orange">
            <Mic size={16} />
            {articulation.eyebrow}
          </div>

          <h2 className="section-title">
            Articulation &amp;{' '}
            <span className="gradient-text">
              Impact
            </span>
          </h2>

          <p className="mt-5 text-lg font-semibold">
            {articulation.tagline}
          </p>

          <p className="mt-4 leading-relaxed text-[var(--text-secondary)]">
            {articulation.description}
          </p>
        </motion.div>

        {articulation.presentations.map((item) => (
          <motion.article
            key={item.id}
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)]"
          >

            {item.images.length > 0 && (
              <div className="articulation-photo-grid grid gap-2 p-3">
                {item.images.map((image) => (
                  <a
                    key={image}
                    href={image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative overflow-hidden rounded-2xl bg-[var(--surface-secondary)]"
                  >
                    <img
                      src={image}
                      alt={item.title}
                      loading="lazy"
                      className="h-[340px] w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute right-4 top-4 rounded-full bg-black/60 p-3 text-white">
                      <ArrowUpRight size={18} />
                    </div>
                  </a>
                ))}
              </div>
            )}

            <div className="p-7 sm:p-10">

              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-brand-orange/10 px-4 py-2 text-sm font-semibold text-brand-orange">
                  {item.category}
                </span>

                <span className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                  <CalendarDays size={16} />
                  {item.year}
                </span>
              </div>

              <h3 className="text-2xl font-bold sm:text-3xl">
                {item.title}
              </h3>

              <div className="mt-3 flex items-center gap-2 text-sm text-[var(--text-muted)]">
                <GraduationCap size={18} />
                {item.organization}
              </div>

              <p className="mt-6 max-w-3xl leading-relaxed text-[var(--text-secondary)]">
                {item.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {item.highlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="rounded-full border border-[var(--border)] bg-[var(--surface-secondary)] px-4 py-2 text-xs font-medium"
                  >
                    {highlight}
                  </span>
                ))}
              </div>

            </div>
          </motion.article>
        ))}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {articulation.capabilities.map((item, index) => {
            const Icon = iconMap[item.icon] || Target

            return (
              <motion.div
                key={item.id}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                  delay: reduceMotion ? 0 : index * 0.07,
                }}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 transition-colors hover:border-brand-orange"
              >

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-orange/10 text-brand-orange">
                  <Icon size={27} />
                </div>

                <h3 className="text-lg font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>

              </motion.div>
            )
          })}

        </div>

      </div>
    </section>
  )
}

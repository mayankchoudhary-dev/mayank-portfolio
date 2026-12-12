import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'

import {
  BriefcaseBusiness,
  GraduationCap,
  ArrowRight,
  ChartColumn,
} from 'lucide-react'

import { profile } from '../../data/profile'
import { experience } from '../../data/experience'

export default function ProfessionalOverview() {
  const reducedMotion = useReducedMotion()

  const journey = [
    ...experience.map(item => ({
      id: item.id,
      title: item.position,
      organization: item.company,
      date: item.startDate
        ? `${item.startDate} – ${
            item.current
              ? 'Present'
              : item.endDate || ''
          }`
        : item.duration,
      description: item.description,
      Icon:
        item.id === 'fhotic'
          ? ChartColumn
          : BriefcaseBusiness,
    })),

    {
      id: 'education',
      title: 'Bachelor of Computer Applications',
      organization: profile.education.university,
      date: '2023 – 2026',
      description:
        'Developed a strong foundation in computer applications, programming, databases and analytical problem-solving.',
      Icon: GraduationCap,
    },
  ]

  return (
    <section
      id="about"
      className="section-padding bg-[var(--background)]"
    >

      <div className="site-container">

        {/* Section Heading */}

        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >

          <h2 className="section-title gradient-text">
            About Me
          </h2>

          <p className="section-description mx-auto mt-4">
            A blend of analytical thinking, technology
            and real-world business experience.
          </p>

        </motion.div>

        {/* Photograph and Biography */}

        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-14">

          <motion.div
            initial={
              reducedMotion
                ? false
                : { opacity: 0, x: -30 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex justify-center"
          >

            <motion.div
              whileHover={
                reducedMotion
                  ? undefined
                  : { y: -12, scale: 1.03 }
              }
              transition={{
                type: 'spring',
                stiffness: 200,
                damping: 20,
              }}
              className="w-full max-w-[300px] rounded-2xl p-[3px] shadow-xl"
              style={{
                background: 'var(--brand-gradient)',
              }}
            >

              <img
                src="/images/profile/mayank-about.jpeg"
                alt={profile.fullName}
                width={1016}
                height={935}
                loading="lazy"
                className="aspect-square w-full rounded-[13px] object-cover object-top"
              />

            </motion.div>

          </motion.div>

          <motion.div
            initial={
              reducedMotion
                ? false
                : { opacity: 0, x: 30 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 shadow-lg sm:p-9"
          >

            <h3 className="mb-5 text-2xl font-bold">
              From Data to Decisions
            </h3>

            <div className="space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">

              <p>
                I am {profile.fullName}, a Data Analyst
                passionate about transforming raw data
                into meaningful business insights.
              </p>

              <p>
                My academic journey in Computer
                Applications at Medi-Caps University
                helped me develop a strong foundation
                in programming, databases and
                analytical problem-solving.
              </p>

              <p>
                Through my professional experience
                across data analytics, business
                intelligence and e-commerce analytics,
                I have developed practical knowledge
                of Python, SQL, Power BI and
                data processing.
              </p>

              <p>
                Today, I focus on bridging the gap
                between raw data and business
                decisions through meaningful analysis,
                interactive dashboards and efficient
                data pipelines.
              </p>

            </div>

            <Link
              to="/about"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-orange transition-all hover:gap-3"
            >
              More About Me
              <ArrowRight size={18} />
            </Link>

          </motion.div>

        </div>

        {/* Professional Journey */}

        <div className="mx-auto mt-16 max-w-6xl">

          <motion.h3
            initial={
              reducedMotion
                ? false
                : { opacity: 0, y: 20 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 text-center text-2xl font-bold"
          >
            My Journey
          </motion.h3>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {journey.map((item, index) => {

              const Icon = item.Icon

              return (

                <motion.article
                  key={item.id}
                  initial={
                    reducedMotion
                      ? false
                      : { opacity: 0, y: 30 }
                  }
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.55,
                    delay: reducedMotion
                      ? 0
                      : index * 0.12,
                  }}
                  className="h-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-md transition-shadow hover:shadow-xl"
                >

                  <div
                    className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl text-[#111827]"
                    style={{
                      background: 'var(--brand-gradient)',
                    }}
                  >
                    <Icon size={21} />
                  </div>

                  <p className="mb-3 font-mono text-xs font-semibold text-brand-orange">
                    {item.date}
                  </p>

                  <h4 className="text-base font-bold leading-snug">
                    {item.title}
                  </h4>

                  <p className="mt-2 text-sm font-medium text-[var(--text-secondary)]">
                    {item.organization}
                  </p>

                  <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                    {item.description}
                  </p>

                </motion.article>

              )
            })}

          </div>

          <div className="mt-10 text-center">

            <Link
              to="/experience"
              className="inline-flex items-center gap-2 rounded-xl border border-brand-orange px-6 py-3 text-sm font-semibold text-brand-orange transition-colors hover:bg-brand-orange/10"
            >
              Explore My Professional Journey
              <ArrowRight size={17} />
            </Link>

          </div>

        </div>

      </div>

    </section>
  )
}

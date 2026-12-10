import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  BriefcaseBusiness,
  GraduationCap,
  FolderCode,
  Database,
  ArrowRight,
} from 'lucide-react'

import { profile } from '../../data/profile'
import { projects } from '../../data/projects'

const overviewItems = [
  {
    icon: BriefcaseBusiness,
    label: 'Current Role',
    value: profile.title,
    description: profile.currentEmployment.company,
  },
  {
    icon: GraduationCap,
    label: 'Education',
    value: 'BCA Graduate',
    description: profile.education.university,
  },
  {
    icon: FolderCode,
    label: 'Portfolio',
    value: `${projects.length} Projects`,
    description: 'Analytics & Data Engineering',
  },
  {
    icon: Database,
    label: 'Core Expertise',
    value: 'Python & SQL',
    description: 'Data Analysis & ETL Pipelines',
  },
]

export default function ProfessionalOverview() {
  return (
    <section
      className="section-padding border-y border-[var(--border)] bg-[var(--surface)]"
      aria-labelledby="overview-heading"
    >
      <div className="site-container">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <p className="mb-3 font-mono text-sm font-semibold uppercase tracking-widest text-brand-orange">
            Professional Overview
          </p>

          <h2
            id="overview-heading"
            className="section-title"
          >
            Turning Data Into{' '}
            <span className="gradient-text">
              Business Value
            </span>
          </h2>

          <p className="section-description mx-auto mt-5">
            {profile.about}
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {overviewItems.map((item) => {
            const Icon = item.icon

            return (
              <motion.article
                key={item.label}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="
                  group rounded-2xl
                  border border-[var(--border)]
                  bg-[var(--background)] p-6
                  transition-colors
                  hover:border-brand-orange
                "
              >
                <div className="
                  mb-6 flex h-14 w-14
                  items-center justify-center
                  rounded-xl bg-brand-orange/10
                  text-brand-orange
                ">
                  <Icon size={27} aria-hidden="true" />
                </div>

                <p className="
                  mb-2 font-mono text-xs
                  uppercase tracking-wider
                  text-[var(--text-muted)]
                ">
                  {item.label}
                </p>

                <h3 className="mb-2 text-xl font-bold">
                  {item.value}
                </h3>

                <p className="
                  text-sm leading-relaxed
                  text-[var(--text-secondary)]
                ">
                  {item.description}
                </p>
              </motion.article>
            )
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/about"
            className="
              inline-flex items-center gap-2
              rounded-xl border
              border-[var(--border)]
              px-6 py-3 font-semibold
              transition-colors
              hover:border-brand-orange
              hover:text-brand-orange
            "
          >
            More About Me
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

      </div>
    </section>
  )
}
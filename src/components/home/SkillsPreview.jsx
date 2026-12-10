import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'

import {
  Code2,
  ChartNoAxesCombined,
  Database,
  ChartColumn,
  Workflow,
  Cloud,
  ArrowRight,
} from 'lucide-react'

import {
  skillCategories,
} from '../../data/skills'

const iconMap = {
  Code2,
  ChartNoAxesCombined,
  Database,
  ChartColumn,
  Workflow,
  Cloud,
}

export default function SkillsPreview() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      className="section-padding"
      aria-labelledby="skills-heading"
    >
      <div className="site-container">

        {/* Section heading */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
          }}
          className="
            mx-auto mb-12 max-w-3xl
            text-center
          "
        >
          <p
            className="
              mb-3 font-mono text-sm
              font-semibold uppercase
              tracking-widest text-brand-orange
            "
          >
            My Technical Toolkit
          </p>

          <h2
            id="skills-heading"
            className="section-title"
          >
            Skills &{' '}

            <span className="gradient-text">
              Technologies
            </span>
          </h2>

          <p
            className="
              section-description mx-auto mt-5
            "
          >
            Tools and technologies I use to
            transform raw data into actionable
            business insights and build reliable
            data processing solutions.
          </p>
        </motion.div>

        {/* Skills grid */}

        <div
          className="
            grid gap-6
            sm:grid-cols-2
            lg:grid-cols-3
          "
        >
          {skillCategories.map((category, index) => {
            const Icon = iconMap[category.icon] || Code2

            return (
              <motion.article
                key={category.id}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 25 }
                }
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion
                    ? 0
                    : index * 0.07,
                }}
                className="
                  group relative overflow-hidden
                  rounded-2xl
                  border border-[var(--border)]
                  bg-[var(--surface)]
                  p-7
                  transition-colors
                  hover:border-brand-orange
                "
                style={{
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                {/* Decorative background */}

                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute
                    -right-12 -top-12
                    h-32 w-32 rounded-full
                    bg-brand-orange/5
                    transition-transform
                    group-hover:scale-150
                  "
                />

                {/* Category icon */}

                <div
                  className="
                    relative mb-6 flex
                    h-14 w-14 items-center
                    justify-center rounded-xl
                    bg-brand-orange/10
                    text-brand-orange
                  "
                >
                  <Icon
                    size={28}
                    aria-hidden="true"
                  />
                </div>

                {/* Category title */}

                <h3
                  className="
                    relative mb-3
                    text-xl font-bold
                  "
                >
                  {category.title}
                </h3>

                {/* Category description */}

                <p
                  className="
                    relative mb-6
                    text-sm leading-relaxed
                    text-[var(--text-secondary)]
                  "
                >
                  {category.description}
                </p>

                {/* Skill tags */}

                <div className="relative flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="
                        rounded-lg
                        border border-[var(--border)]
                        bg-[var(--background)]
                        px-3 py-2
                        text-xs font-medium
                        text-[var(--text-secondary)]
                        transition-colors
                        hover:border-brand-orange
                        hover:text-brand-orange
                      "
                    >
                      {skill.name}

                      {skill.level && (
                        <span className="ml-1 opacity-75">
                          ({skill.level})
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* Explore skills button */}

        <div className="mt-12 text-center">
          <Link
            to="/skills"
            className="
              inline-flex items-center gap-2
              rounded-xl
              border border-[var(--border)]
              bg-[var(--surface)]
              px-6 py-3
              font-semibold
              transition-colors
              hover:border-brand-orange
              hover:text-brand-orange
            "
          >
            Explore All Skills

            <ArrowRight
              size={18}
              aria-hidden="true"
            />
          </Link>
        </div>

      </div>
    </section>
  )
}
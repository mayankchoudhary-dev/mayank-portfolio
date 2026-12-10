import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  Download,
  Database,
  ChartColumn,
  Code2,
  MapPin,
  ArrowUpRight,
} from 'lucide-react'

import { profile } from '../../data/profile'

const heroSkills = [
  'Python',
  'SQL',
  'Power BI',
  'PostgreSQL',
  'PySpark',
]

export default function HeroSection() {
  const reduceMotion = useReducedMotion()

  const reveal = (delay = 0) => ({
    initial: reduceMotion
      ? false
      : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduceMotion ? 0 : 0.65,
      delay: reduceMotion ? 0 : delay,
    },
  })

  return (
    <section
      className="
        relative isolate overflow-hidden
        py-16 lg:py-24
      "
      aria-labelledby="hero-heading"
    >
      {/* Background grid */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          -z-10 opacity-40
        "
        style={{
          backgroundImage:
            'radial-gradient(var(--text-muted) 0.7px, transparent 0.7px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Decorative background glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -left-32 top-0 -z-10
          h-96 w-96 rounded-full
          bg-brand-yellow/10 blur-[100px]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-32 bottom-0 -z-10
          h-96 w-96 rounded-full
          bg-brand-rose/10 blur-[100px]
        "
      />

      <div
        className="
          site-container grid items-center
          gap-14 lg:min-h-[560px]
          lg:grid-cols-[0.85fr_1.15fr]
          lg:gap-20
        "
      >
        {/* Profile photograph */}

        <motion.div
          {...reveal()}
          className="
            relative mx-auto w-full
            max-w-[420px]
          "
        >
          <div
            className="
              relative rounded-[32px] p-[3px]
            "
            style={{
              background: 'var(--brand-gradient)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <div
              className="
                overflow-hidden rounded-[29px]
                bg-[var(--surface)]
              "
            >
              <img
                src={profile.assets.profileImage}
                alt={`${profile.fullName}, Data Analyst`}
                width="1016"
                height="935"
                loading="eager"
                fetchPriority="high"
                className="
                  aspect-[4/4.5] w-full
                  object-cover object-top
                "
              />
            </div>
          </div>

          {/* Database floating element */}

          <motion.div
            aria-hidden="true"
            animate={
              reduceMotion ? undefined : { y: [0, -8, 0] }
            }
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="
              absolute -left-3 top-10
              flex h-14 w-14 items-center
              justify-center rounded-2xl
              border border-[var(--border)]
              bg-[var(--surface)]
              text-brand-orange
              shadow-lg sm:-left-7
            "
          >
            <Database size={26} />
          </motion.div>

          {/* Analytics floating element */}

          <motion.div
            aria-hidden="true"
            animate={
              reduceMotion ? undefined : { y: [0, 8, 0] }
            }
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="
              absolute -right-3 top-1/3
              flex h-14 w-14 items-center
              justify-center rounded-2xl
              border border-[var(--border)]
              bg-[var(--surface)]
              text-brand-orange
              shadow-lg sm:-right-7
            "
          >
            <ChartColumn size={26} />
          </motion.div>

          {/* Profile information card */}

          <div
            className="
              absolute -bottom-6 left-1/2
              flex w-[88%] -translate-x-1/2
              items-center gap-4 rounded-2xl
              border border-[var(--border)]
              bg-[var(--surface)] p-4
              shadow-lg
            "
          >
            <div
              className="
                flex h-12 w-12 shrink-0
                items-center justify-center
                rounded-xl bg-brand-orange/10
                text-brand-orange
              "
            >
              <Code2 size={24} />
            </div>

            <div className="min-w-0">
              <p className="text-sm font-bold">
                {profile.title}
              </p>

              <p
                className="
                  text-xs text-[var(--text-secondary)]
                "
              >
                {profile.currentEmployment.company}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Hero content */}

        <div className="pt-4 lg:pt-0">
          <motion.div {...reveal(0.1)}>
            <div
              className="
                mb-6 inline-flex items-center gap-2
                rounded-full
                border border-[var(--border)]
                bg-[var(--surface)]
                px-4 py-2 font-mono text-xs
                text-[var(--text-secondary)]
              "
            >
              <span
                className="
                  h-2 w-2 rounded-full
                  bg-brand-orange
                "
              />

              Data Analytics & Engineering
            </div>

            <p
              className="
                mb-3 font-mono text-sm
                font-medium uppercase
                tracking-[0.2em]
                text-[var(--text-secondary)]
              "
            >
              Hello, I'm
            </p>
          </motion.div>

          <motion.h1
            {...reveal(0.2)}
            id="hero-heading"
            className="
              text-4xl font-bold
              tracking-tight sm:text-5xl
              lg:text-6xl
            "
          >
            {profile.fullName}

            <span
              className="
                gradient-text mt-3 block
                text-5xl sm:text-6xl
                lg:text-7xl
              "
            >
              {profile.title}.
            </span>
          </motion.h1>

          <motion.h2
            {...reveal(0.3)}
            className="
              mt-6 text-xl font-semibold
              leading-relaxed sm:text-2xl
            "
          >
            {profile.tagline}
          </motion.h2>

          <motion.p
            {...reveal(0.4)}
            className="
              mt-5 max-w-2xl text-base
              leading-relaxed
              text-[var(--text-secondary)]
              sm:text-lg
            "
          >
            {profile.introduction}
          </motion.p>

          {/* Action buttons */}

          <motion.div
            {...reveal(0.5)}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Link
              to="/projects"
              className="
                inline-flex items-center gap-2
                rounded-xl px-6 py-4
                font-semibold
                transition-transform
                hover:-translate-y-1
              "
              style={{
                background: 'var(--brand-gradient)',
                color: '#111827',
              }}
            >
              View Projects

              <ArrowRight
                size={18}
                aria-hidden="true"
              />
            </Link>

            <a
              href={profile.assets.resume}
              download="Mayank_Choudhary_Resume.pdf"
              className="
                inline-flex items-center gap-2
                rounded-xl
                border border-[var(--border)]
                bg-[var(--surface)]
                px-6 py-4 font-semibold
                transition-colors
                hover:border-brand-orange
              "
            >
              <Download
                size={18}
                aria-hidden="true"
              />

              Download CV
            </a>
          </motion.div>

          {/* Featured technologies */}

          <motion.div
            {...reveal(0.6)}
            className="mt-8 flex flex-wrap gap-2"
          >
            {heroSkills.map((skill) => (
              <span
                key={skill}
                className="
                  rounded-lg
                  border border-[var(--border)]
                  bg-[var(--surface)]
                  px-3 py-1.5 font-mono text-xs
                  text-[var(--text-secondary)]
                "
              >
                {skill}
              </span>
            ))}
          </motion.div>

          {/* Location and social links */}

          <motion.div
            {...reveal(0.7)}
            className="
              mt-8 flex flex-wrap items-center
              gap-x-6 gap-y-3 text-sm
              text-[var(--text-secondary)]
            "
          >
            <span className="inline-flex items-center gap-2">
              <MapPin
                size={16}
                aria-hidden="true"
              />

              {profile.location.city}, India
            </span>

            <a
              href={profile.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex items-center gap-1
                hover:text-brand-orange
              "
            >
              GitHub

              <ArrowUpRight
                size={14}
                aria-hidden="true"
              />
            </a>

            <a
              href={profile.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex items-center gap-1
                hover:text-brand-orange
              "
            >
              LinkedIn

              <ArrowUpRight
                size={14}
                aria-hidden="true"
              />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
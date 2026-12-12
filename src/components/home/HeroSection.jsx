import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import {
  Download,
  ArrowRight,
  MapPin,
  Code2,
  ArrowUpRight,
} from 'lucide-react'

import { profile } from '../../data/profile'
import AnimatedPortrait from '../animations/AnimatedPortrait'
import DataBackground from '../animations/DataBackground'

const heroSkills = [
  'Python',
  'SQL',
  'Power BI',
  'PostgreSQL',
  'Pandas',
  'PySpark',
  'ETL Pipelines',
]

export default function HeroSection() {
  const { t } = useTranslation()
  const reducedMotion = useReducedMotion()

  return (
    <section className="relative isolate flex min-h-[calc(100svh-var(--navbar-height))] items-center overflow-hidden">

      <DataBackground />

      <div className="site-container relative z-10 py-20">

        <div className="mx-auto grid max-w-[1080px] items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <AnimatedPortrait />
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center lg:text-left"
          >

            <p className="mb-3 text-lg text-[var(--text-secondary)]">
              {t('heroGreeting', { name: profile.fullName })}
            </p>

            <h1 className="gradient-text font-display text-5xl font-bold leading-tight sm:text-6xl">
              {t('Data Analyst')}
            </h1>

            <h2 className="mt-5 text-xl font-semibold leading-relaxed">
              {t('heroTagline')}
            </h2>

            <div
              className="mx-auto my-5 h-1 w-20 rounded-full lg:mx-0"
              style={{ background: 'var(--brand-gradient)' }}
            />

            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              {t('heroIntroduction')}
            </p>

            <p className="mt-6 font-semibold">
              {t('heroExpertise')}
            </p>

            <div className="mt-3 space-y-3 text-sm text-[var(--text-secondary)]">

              {[
                'Data Analytics and Business Intelligence',
                'Python, SQL and Database Management',
                'Power BI Dashboards and Data Visualization',
                'Data Engineering and ETL Pipelines',
              ].map(item => (

                <div
                  key={t(item)}
                  className="flex items-center justify-center gap-3 lg:justify-start"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-brand-orange" />
                  {item}
                </div>

              ))}

            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">

              <a
                href={profile.assets.resume}
                download
                className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 font-semibold text-[#111827] shadow-lg transition-transform hover:-translate-y-1"
                style={{ background: 'var(--brand-gradient)' }}
              >
                <Download size={18} />
                {t('Download Resume')}
              </a>

              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-brand-orange px-6 py-3.5 font-semibold text-brand-orange transition-colors hover:bg-brand-orange/10"
              >
                {t('View Projects')}
                <ArrowRight size={18} />
              </Link>

            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-2 lg:justify-start">

              {heroSkills.map(skill => (

                <span
                  key={skill}
                  className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium shadow-sm"
                >
                  {skill}
                </span>

              ))}

            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-5 text-sm lg:justify-start">

              <span className="inline-flex items-center gap-2 text-[var(--text-muted)]">
                <MapPin size={16} className="text-brand-orange" />
                {profile.location.city}, {profile.location.country}
              </span>

              <a
                href={profile.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-brand-orange"
              >
                <Code2 size={16} />
                GitHub
              </a>

              <a
                href={profile.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-brand-orange"
              >
                LinkedIn
                <ArrowUpRight size={15} />
              </a>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  )
}

import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'

export function PageHeader({ eyebrow, title, accent, description }) {
  const reduced = useReducedMotion()

  return (
    <header className="relative isolate overflow-hidden border-b border-[var(--border)] py-20 text-center lg:py-28">
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-20"
        style={{ backgroundImage: 'radial-gradient(var(--text-muted) 1px, transparent 1px)', backgroundSize: '26px 26px' }}
      />
      <div aria-hidden="true" className="absolute left-1/4 top-0 -z-10 h-64 w-64 rounded-full bg-brand-orange/10 blur-[100px]" />
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="site-container"
      >
        <p className="mb-4 font-mono text-sm uppercase tracking-widest text-brand-orange">{eyebrow}</p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          {title} <span className="gradient-text">{accent}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-[var(--text-secondary)]">
          {description}
        </p>
      </motion.div>
    </header>
  )
}

export function Panel({ children, className = '' }) {
  return (
    <div className={'rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 ' + className}>
      {children}
    </div>
  )
}

export function Tags({ items = [] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map(item => (
        <span key={item} className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 font-mono text-xs">
          {item}
        </span>
      ))}
    </div>
  )
}

export function PageCTA({ title, description, to, label }) {
  return (
    <section className="site-container pb-20">
      <Panel className="text-center">
        <h2 className="text-3xl font-bold">{title}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-[var(--text-secondary)]">{description}</p>
        <Link to={to}
          className="mt-6 inline-flex items-center gap-2 rounded-xl px-6 py-4 font-semibold"
          style={{ background: 'var(--brand-gradient)', color: '#111827' }}
        >
          {label} <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </Panel>
    </section>
  )
}

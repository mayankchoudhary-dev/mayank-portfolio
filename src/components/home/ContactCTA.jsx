import { Link } from 'react-router-dom'
import { Mail, ArrowRight, Download, ArrowUpRight } from 'lucide-react'
import { profile } from '../../data/profile'

export default function ContactCTA() {
  return (
    <section className="section-padding">
      <div className="site-container">
        <div className="relative isolate overflow-hidden rounded-[32px] border border-[var(--border)] bg-[var(--surface)] px-6 py-16 text-center sm:px-12 lg:py-20">

          <div aria-hidden="true" className="absolute -left-20 -top-20 -z-10 h-64 w-64 rounded-full bg-brand-yellow/15 blur-[80px]" />
          <div aria-hidden="true" className="absolute -bottom-20 -right-20 -z-10 h-64 w-64 rounded-full bg-brand-rose/15 blur-[80px]" />

          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-orange/10 text-brand-orange">
            <Mail size={30} aria-hidden="true" />
          </div>

          <p className="mb-4 font-mono text-sm uppercase tracking-widest text-brand-orange">
            Let's Connect
          </p>

          <h2 className="mx-auto max-w-3xl text-3xl font-bold sm:text-5xl">
            Let's Turn Data Into{' '}
            <span className="gradient-text">Something Meaningful.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-[var(--text-secondary)]">
            Interested in discussing data analytics, business intelligence,
            data engineering or professional opportunities? Let's connect.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl px-6 py-4 font-semibold" style={{ background: 'var(--brand-gradient)', color: '#111827' }}>
              Get In Touch <ArrowRight size={18} aria-hidden="true" />
            </Link>

            <a href={profile.socialLinks.email} className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-6 py-4 font-semibold hover:border-brand-orange">
              <Mail size={18} aria-hidden="true" /> Email Me
            </a>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm">
            {['linkedin', 'github'].filter(platform => profile.socialLinks[platform]).map(platform => (
              <a key={platform} href={profile.socialLinks[platform]} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-brand-orange">
                {platform === 'github' ? 'GitHub' : 'LinkedIn'}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ))}

            {profile.assets.resume && (
              <a href={profile.assets.resume} download="Mayank_Choudhary_Resume.pdf" className="inline-flex items-center gap-2 hover:text-brand-orange">
                <Download size={16} aria-hidden="true" /> Download Resume
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

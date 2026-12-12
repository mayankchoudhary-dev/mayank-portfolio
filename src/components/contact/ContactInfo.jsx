import {
  Mail,
  Link2,
  Code2,
  MapPin,
  ArrowUpRight,
} from 'lucide-react'

import { profile } from '../../data/profile'

export default function ContactInfo() {
  const contacts = [
    {
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      Icon: Mail,
    },
    {
      label: 'LinkedIn',
      value: profile.fullName,
      href: profile.socialLinks.linkedin,
      Icon: Link2,
    },
    {
      label: 'GitHub',
      value: 'mayankchoudhary-dev',
      href: profile.socialLinks.github,
      Icon: Code2,
    },
  ]

  return (
    <div className="space-y-6">

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 shadow-lg">

        <h3 className="mb-7 text-xl font-bold">
          Contact Information
        </h3>

        <div className="space-y-6">

          {contacts.map(({ label, value, href, Icon }) => (

            <a
              key={label}
              href={href}
              target={label === 'Email' ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="group flex items-center gap-4"
            >

              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-[#111827]"
                style={{ background: 'var(--brand-gradient)' }}
              >
                <Icon size={22} />
              </div>

              <div className="min-w-0 flex-1">

                <p className="text-xs text-[var(--text-muted)]">
                  {label}
                </p>

                <p className="mt-1 break-all text-sm font-medium group-hover:text-brand-orange">
                  {value}
                </p>

              </div>

              <ArrowUpRight
                size={16}
                className="shrink-0 text-[var(--text-muted)]"
              />

            </a>

          ))}

        </div>

      </div>

      <div
        className="rounded-2xl border border-brand-orange/20 p-9 text-center shadow-md"
        style={{
          background:
            'linear-gradient(135deg, rgba(255,184,0,.09), rgba(244,63,94,.08))',
        }}
      >

        <MapPin
          size={46}
          strokeWidth={1.8}
          className="mx-auto mb-5 text-brand-orange"
        />

        <h3 className="text-xl font-bold">
          Based in {profile.location.city}, {profile.location.country}
        </h3>

        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          {profile.location.state}, {profile.location.country}
        </p>

        <p className="mt-3 text-sm text-[var(--text-muted)]">
          Open to professional opportunities
        </p>

      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 shadow-lg">

        <h3 className="mb-5 text-center text-xl font-bold">
          Connect With Me
        </h3>

        <div className="flex flex-wrap justify-center gap-3">

          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#16a34a] px-4 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-1"
          >
            <Mail size={18} />
            Email
          </a>

          <a
            href={profile.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#2563eb] px-4 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-1"
          >
            <Link2 size={18} />
            LinkedIn
          </a>

          <a
            href={profile.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#111827] github-connect-button px-4 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-1"
          >
            <Code2 size={18} />
            GitHub
          </a>

        </div>

      </div>

    </div>
  )
}

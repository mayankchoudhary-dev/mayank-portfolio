import { Link } from 'react-router-dom'
import { Mail, ArrowUpRight } from 'lucide-react'

import { profile } from '../data/profile'
import { footerLinks } from '../data/navigation'

const currentYear = new Date().getFullYear()

function GithubIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.29-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.64 0c2.15-1.45 3.1-1.15 3.1-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.04.76 2.1v3.09c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z" />
    </svg>
  )
}

function LinkedinIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52C22 2.68 21.31 2 20.45 2ZM7.93 18.74H4.96V9.2h2.97v9.54ZM6.45 7.9a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.29 10.84h-2.96V14.1c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.72H9.48V9.2h2.84v1.3h.04c.39-.75 1.36-1.54 2.8-1.54 3 0 3.58 1.97 3.58 4.54v5.24Z" />
    </svg>
  )
}

const socialLinks = [
  {
    name: 'GitHub',
    url: profile.socialLinks.github,
    Icon: GithubIcon,
  },
  {
    name: 'LinkedIn',
    url: profile.socialLinks.linkedin,
    Icon: LinkedinIcon,
  },
  {
    name: 'Email',
    url: profile.socialLinks.email,
    Icon: Mail,
  },
]

export default function Footer() {
  return (
    <footer
      className="
        border-t border-[var(--border)]
        bg-[var(--surface)]
      "
    >
      <div className="site-container py-14">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <Link
              to="/"
              className="
                gradient-text font-display
                text-4xl font-bold
              "
            >
              {profile.initials}.
            </Link>

            <h2 className="mt-5 text-xl font-bold">
              {profile.fullName}
            </h2>

            <p className="mt-1 text-sm font-medium text-brand-orange">
              {profile.title}
            </p>

            <p
              className="
                mt-4 max-w-sm text-sm leading-relaxed
                text-[var(--text-secondary)]
              "
            >
              Transforming raw data into meaningful
              insights through analytics, programming
              and data engineering.
            </p>
          </div>

          <div>
            <h2 className="mb-5 text-base font-semibold">
              Quick Links
            </h2>

            <div className="grid grid-cols-2 gap-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="
                    text-sm text-[var(--text-secondary)]
                    transition-colors hover:text-brand-orange
                  "
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-5 text-base font-semibold">
              Let's Connect
            </h2>

            <p className="text-sm text-[var(--text-secondary)]">
              {profile.location.city},{' '}
              {profile.location.country}
            </p>

            <a
              href={profile.socialLinks.email}
              className="
                mt-3 block break-all text-sm
                text-[var(--text-secondary)]
                hover:text-brand-orange
              "
            >
              {profile.email}
            </a>

            <div className="mt-5 flex gap-3">
              {socialLinks.map(({ name, url, Icon }) => (
                <a
                  key={name}
                  href={url}
                  target={name === 'Email' ? undefined : '_blank'}
                  rel={name === 'Email' ? undefined : 'noopener noreferrer'}
                  aria-label={name}
                  title={name}
                  className="
                    flex h-11 w-11 items-center
                    justify-center rounded-xl
                    border border-[var(--border)]
                    text-[var(--text-secondary)]
                    transition-colors
                    hover:border-brand-orange
                    hover:text-brand-orange
                  "
                >
                  <Icon size={19} aria-hidden="true" />
                </a>
              ))}
            </div>

            <Link
              to="/contact"
              className="
                mt-6 inline-flex items-center gap-2
                text-sm font-semibold text-brand-orange
              "
            >
              Get in Touch
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div
          className="
            mt-12 flex flex-col gap-3
            border-t border-[var(--border)]
            pt-6 text-sm
            text-[var(--text-muted)]
            sm:flex-row sm:items-center
            sm:justify-between
          "
        >
          <p>
            © {currentYear} {profile.fullName}.
            All rights reserved.
          </p>

          <p>Designed with React &amp; Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  )
}

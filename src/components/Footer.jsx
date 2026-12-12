import { Link } from 'react-router-dom'
import { Mail, Link2, Code2 } from 'lucide-react'

const links = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Skills', path: '/skills' },
  { label: 'Projects', path: '/projects' },
  { label: 'Experience', path: '/experience' },
  { label: 'Certifications', path: '/certifications' },
  { label: 'Books', path: '/books' },
  { label: 'Resume', path: '/resume' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
]

const socials = [
  {
    label: 'Email',
    href: 'mailto:mayankchoudhary8558@gmail.com',
    Icon: Mail,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mayank-choudhary18',
    Icon: Link2,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/mayankchoudhary-dev',
    Icon: Code2,
  },
]

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#111827] px-6 py-12 text-center text-white">

      <div className="mx-auto max-w-5xl">

        <Link
          to="/"
          className="gradient-text font-display text-3xl font-bold"
        >
          MC.
        </Link>

        <p className="mt-3 text-sm text-slate-400">
          Mayank Choudhary · Data Analyst
        </p>

        <nav
          aria-label="Footer navigation"
          className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-4"
        >

          {links.map(link => (

            <Link
              key={link.path}
              to={link.path}
              className="text-sm text-slate-400 transition-colors hover:text-brand-orange"
            >
              {link.label}
            </Link>

          ))}

        </nav>

        <div className="mt-8 flex justify-center gap-4">

          {socials.map(({ label, href, Icon }) => (

            <a
              key={label}
              href={href}
              aria-label={label}
              target={label === 'Email' ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/5 text-slate-300 transition-all hover:-translate-y-1 hover:bg-brand-orange hover:text-[#111827]"
            >
              <Icon size={19} />
            </a>

          ))}

        </div>

        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-4 py-2 text-xs font-medium text-green-400">

          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
          </span>

          Open to Work — Data Analyst

        </div>

        <p className="mt-6 text-xs text-slate-400">
          © {year} Mayank Choudhary. All rights reserved.
        </p>

      </div>

    </footer>
  )
}

import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'

import ThemeToggle from './ThemeToggle'
import { profile } from '../data/profile'
import {
  navigationLinks,
  resumeLink,
} from '../data/navigation'

export default function Navbar({ theme, toggleTheme }) {
  const [openPath, setOpenPath] = useState(null)
  const { pathname } = useLocation()

  const menuOpen = openPath === pathname

  const closeMenu = () => setOpenPath(null)

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-200 ${
      isActive
        ? 'text-brand-orange'
        : 'text-[var(--text-secondary)] hover:text-brand-orange'
    }`

  return (
    <header
      className="
        sticky top-0 z-50
        border-b border-[var(--border)]
        bg-[var(--background)]/95
        backdrop-blur-xl
      "
    >
      <nav
        aria-label="Main navigation"
        className="
          site-container flex
          h-[var(--navbar-height)]
          items-center justify-between gap-6
        "
      >
        <Link
          to="/"
          onClick={closeMenu}
          aria-label={`${profile.fullName} - Home`}
          className="
            gradient-text font-display
            text-3xl font-bold tracking-tight
          "
        >
          {profile.initials}.
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navigationLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={linkClass}
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle
            theme={theme}
            toggleTheme={toggleTheme}
          />

          <Link
            to={resumeLink.path}
            className="
              hidden items-center gap-2
              rounded-xl px-5 py-3
              text-sm font-semibold text-white
              transition-opacity hover:opacity-90
              sm:inline-flex
            "
            style={{
              background: 'var(--brand-gradient)',
            }}
          >
            {resumeLink.label}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() =>
              setOpenPath(menuOpen ? null : pathname)
            }
            aria-label={
              menuOpen ? 'Close menu' : 'Open menu'
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="
              flex h-11 w-11 items-center
              justify-center rounded-xl
              border border-[var(--border)]
              text-[var(--text-primary)]
              lg:hidden
            "
          >
            {menuOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Menu size={22} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="
            border-t border-[var(--border)]
            bg-[var(--surface)]
            lg:hidden
          "
        >
          <div className="site-container flex flex-col gap-2 py-5">
            {navigationLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-sm font-medium ${
                    isActive
                      ? 'bg-[var(--surface-secondary)] text-brand-orange'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--surface-secondary)]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <Link
              to={resumeLink.path}
              onClick={closeMenu}
              className="
                mt-2 flex items-center
                justify-center gap-2 rounded-xl
                px-5 py-3 text-sm
                font-semibold text-white
              "
              style={{
                background: 'var(--brand-gradient)',
              }}
            >
              View Resume
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

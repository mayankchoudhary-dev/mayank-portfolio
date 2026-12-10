import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle({ theme, toggleTheme }) {
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        isDark
          ? 'Switch to light mode'
          : 'Switch to dark mode'
      }
      title={
        isDark
          ? 'Switch to light mode'
          : 'Switch to dark mode'
      }
      className="
        inline-flex h-11 w-11
        items-center justify-center
        rounded-xl
        border border-[var(--border)]
        bg-[var(--surface)]
        text-[var(--text-primary)]
        transition-all duration-200
        hover:border-brand-orange
        hover:text-brand-orange
      "
    >
      {isDark ? (
        <Sun size={20} aria-hidden="true" />
      ) : (
        <Moon size={20} aria-hidden="true" />
      )}
    </button>
  )
}

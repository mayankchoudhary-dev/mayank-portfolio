import { useState } from 'react'
import { Send, Mail } from 'lucide-react'
import { profile } from '../../data/profile'

export default function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })

  function handleChange(event) {
    const { name, value } = event.target

    setForm(previous => ({
      ...previous,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const subject = encodeURIComponent(
      `Portfolio Enquiry from ${form.name.trim()}`
    )

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )

    window.location.href =
      `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const inputClass =
    'w-full rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] px-4 py-3.5 text-sm text-[var(--text-primary)] outline-none transition-colors focus:border-brand-orange'

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 shadow-lg">

      <h3 className="mb-2 text-xl font-bold">
        Send a Message
      </h3>

      <p className="mb-7 text-sm text-[var(--text-muted)]">
        Have an opportunity or project in mind?
        I would love to hear from you.
      </p>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        <div>

          <label
            htmlFor="contact-name"
            className="mb-2 block text-sm font-medium"
          >
            Name
          </label>

          <input
            id="contact-name"
            name="name"
            value={form.name}
            onChange={handleChange}
            type="text"
            autoComplete="name"
            placeholder="Your name"
            required
            maxLength={100}
            className={inputClass}
          />

        </div>

        <div>

          <label
            htmlFor="contact-email"
            className="mb-2 block text-sm font-medium"
          >
            Email
          </label>

          <input
            id="contact-email"
            name="email"
            value={form.email}
            onChange={handleChange}
            type="email"
            autoComplete="email"
            placeholder="your.email@example.com"
            required
            maxLength={254}
            className={inputClass}
          />

        </div>

        <div>

          <label
            htmlFor="contact-message"
            className="mb-2 block text-sm font-medium"
          >
            Message
          </label>

          <textarea
            id="contact-message"
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Tell me about your project or opportunity..."
            rows={7}
            required
            maxLength={3000}
            className={`${inputClass} resize-y`}
          />

        </div>

        <button
          type="submit"
          disabled={
            !form.name.trim() ||
            !form.email.trim() ||
            !form.message.trim()
          }
          className="flex w-full items-center justify-center gap-3 rounded-xl px-6 py-4 font-semibold text-[#111827] transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
          style={{ background: 'var(--brand-gradient)' }}
        >
          <Send size={19} />
          Send Message
        </button>

        <p className="text-center text-xs leading-relaxed text-[var(--text-muted)]">
          Opens your email application with the message ready to send.
        </p>

      </form>

      <div className="mt-7 border-t border-[var(--border)] pt-6 text-center">

        <Mail
          size={23}
          className="mx-auto mb-3 text-brand-orange"
        />

        <p className="text-sm text-[var(--text-muted)]">
          Prefer direct email?
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="mt-2 block break-all text-sm font-medium text-brand-orange hover:underline"
        >
          {profile.email}
        </a>

      </div>

    </div>
  )
}

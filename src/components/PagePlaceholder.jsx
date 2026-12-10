export default function PagePlaceholder({
  title,
  description,
}) {
  return (
    <section className="section-padding">
      <div className="site-container py-16 text-center">
        <p
          className="
            mb-4 font-mono text-sm
            uppercase tracking-widest
            text-brand-orange
          "
        >
          Portfolio
        </p>

        <h1 className="section-title gradient-text">
          {title}
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-[var(--text-secondary)]">
          {description}
        </p>

        <div
          className="
            mx-auto mt-10 max-w-xl
            rounded-2xl border border-[var(--border)]
            bg-[var(--surface)] p-8
          "
        >
          <p className="text-sm text-[var(--text-muted)]">
            This page is currently under development.
          </p>
        </div>
      </div>
    </section>
  )
}

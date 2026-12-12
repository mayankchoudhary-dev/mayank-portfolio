export default function OpenToWork() {
  return (
    <div
      className="inline-flex items-center gap-2 rounded-full border-2 border-white px-4 py-2 text-xs font-bold text-[#111827] shadow-lg"
      style={{ background: 'var(--brand-gradient)' }}
    >
      <span className="relative flex h-3 w-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75 motion-reduce:animate-none" />
        <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500" />
      </span>

      Open to Work
    </div>
  )
}

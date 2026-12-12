import { useId } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const symbols = [
  { text: 'SELECT *', x: 8, y: 18, color: '#14b8a6' },
  { text: '101101', x: 82, y: 12, color: '#f59e0b' },
  { text: 'df.groupby()', x: 76, y: 78, color: '#f43f5e' },
  { text: 'SQL', x: 16, y: 65, color: '#6366f1' },
  { text: 'SUM()', x: 43, y: 9, color: '#f59e0b' },
  { text: 'Σ(x)', x: 91, y: 47, color: '#14b8a6' },
  { text: 'ETL', x: 5, y: 84, color: '#f43f5e' },
  { text: 'Python', x: 61, y: 91, color: '#6366f1' },
  { text: 'JOIN', x: 29, y: 34, color: '#14b8a6' },
  { text: '01001', x: 68, y: 25, color: '#f59e0b' },
]

const chartPath =
  'M0 300 L70 285 L140 310 L210 250 L280 270 L350 210 L420 230 L490 175 L560 195 L630 135 L700 160 L770 100 L840 120 L910 65 L1000 90 L1100 40 L1200 65'

export default function DataBackground() {
  const reducedMotion = useReducedMotion()
  const gradientId = useId()

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'radial-gradient(var(--text-muted) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-brand-yellow/10 blur-[120px]" />

      <div className="absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-brand-rose/10 blur-[130px]" />

      <svg
        viewBox="0 0 1200 500"
        preserveAspectRatio="none"
        className="absolute bottom-0 h-[70%] w-full opacity-20"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor="#ffb800"
              stopOpacity="0.3"
            />
            <stop
              offset="100%"
              stopColor="#ffb800"
              stopOpacity="0"
            />
          </linearGradient>
        </defs>

        <path
          d={`${chartPath} L1200 500 L0 500 Z`}
          fill={`url(#${gradientId})`}
        />

        <motion.path
          d={chartPath}
          fill="none"
          stroke="#ffb800"
          strokeWidth="2"
          initial={reducedMotion ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: reducedMotion ? 0 : 4 }}
        />

        {[35, 70, 48, 110, 80, 135, 95, 160].map(
          (height, index) => (
            <motion.rect
              key={index}
              x={index * 155 + 30}
              y={500 - height}
              width="16"
              height={height}
              rx="3"
              fill="#14b8a6"
              initial={false}
              animate={
                reducedMotion
                  ? { opacity: 0.4 }
                  : { opacity: [0.2, 0.7, 0.2] }
              }
              transition={{
                duration: 5,
                delay: index * 0.4,
                repeat: reducedMotion ? 0 : Infinity,
              }}
            />
          )
        )}
      </svg>

      {symbols.map((item, index) => (
        <motion.span
          key={item.text}
          className="absolute select-none font-mono text-xs font-semibold sm:text-sm"
          style={{
            left: `${item.x}%`,
            top: `${item.y}%`,
            color: item.color,
          }}
          animate={
            reducedMotion
              ? { opacity: 0.12 }
              : {
                  y: [0, -20, 0],
                  opacity: [0.08, 0.25, 0.08],
                }
          }
          transition={{
            duration: 6 + index * 0.5,
            repeat: reducedMotion ? 0 : Infinity,
            ease: 'easeInOut',
            delay: index * 0.3,
          }}
        >
          {item.text}
        </motion.span>
      ))}

    </div>
  )
}

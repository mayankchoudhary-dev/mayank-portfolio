import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Camera, ArrowUpRight } from 'lucide-react'

const photos = [
  {
    id: 1,
    image: '/images/achievements/cause-2026-award-winner.jpeg',
    title: 'A Moment of Recognition',
    description: 'Receiving recognition at CAUSE 2026.',
    featured: true,
  },
  {
    id: 2,
    image: '/images/achievements/cause-2026-certificates.jpeg',
    title: 'Awards of Excellence',
    description: 'Promising Startup and Spirit of Innovation Awards.',
    featured: false,
  },
  {
    id: 3,
    image: '/images/achievements/cause-2026-recognition.webp',
    title: 'Celebrating Innovation',
    description: 'Memories from the Global Open Innovation Challenge.',
    featured: false,
  },
]

function GalleryCard({ photo, index }) {
  const [failed, setFailed] = useState(false)
  const reduceMotion = useReducedMotion()

  if (failed) return null

  return (
    <motion.a
      href={photo.image}
      target="_blank"
      rel="noopener noreferrer"
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : index * 0.1 }}
      className={`group block overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] ${photo.featured ? 'md:col-span-2' : ''}`}
    >
      <div className="relative overflow-hidden bg-[var(--surface-secondary)]">
        <img
          src={photo.image}
          alt={photo.title}
          onError={() => setFailed(true)}
          loading="lazy"
          className={`w-full object-contain transition-transform duration-700 group-hover:scale-105 ${photo.featured ? 'h-[380px] sm:h-[500px]' : 'h-[280px] sm:h-[340px]'}`}
        />
        <div className="absolute right-4 top-4 rounded-full bg-black/60 p-3 text-white">
          <ArrowUpRight size={20} />
        </div>
      </div>

      <div className="p-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand-orange">
          CAUSE 2026
        </p>
        <h3 className="text-xl font-bold">{photo.title}</h3>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          {photo.description}
        </p>
      </div>
    </motion.a>
  )
}

export default function AchievementGallery() {
  return (
    <section className="mt-20">
      <div className="mb-10">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-brand-orange/10 px-4 py-2 text-sm font-semibold text-brand-orange">
          <Camera size={16} />
          Beyond the Certificates
        </div>

        <h2 className="text-3xl font-bold sm:text-4xl">
          Moments of <span className="gradient-text">Recognition</span>
        </h2>

        <p className="mt-4 max-w-2xl leading-relaxed text-[var(--text-secondary)]">
          Celebrating innovation, teamwork and entrepreneurial achievements through memorable experiences.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {photos.map((photo, index) => (
          <GalleryCard key={photo.id} photo={photo} index={index} />
        ))}
      </div>
    </section>
  )
}

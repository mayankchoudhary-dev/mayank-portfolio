import { motion, useReducedMotion } from 'framer-motion'
import ContactInfo from './ContactInfo'
import ContactForm from './ContactForm'

export default function ContactSection() {
  const reducedMotion = useReducedMotion()

  return (
    <section
      id="get-in-touch"
      className="section-padding bg-[var(--background)]"
    >

      <div className="site-container">

        <div className="mx-auto mb-14 max-w-3xl text-center">

          <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-widest text-brand-orange">
            Let's Connect
          </p>

          <h2 className="section-title gradient-text">
            Get In Touch
          </h2>

          <p className="section-description mx-auto mt-5">
            Let's discuss how data and analytics can drive
            meaningful business decisions.
          </p>

        </div>

        <div className="mx-auto grid max-w-5xl items-start gap-8 lg:grid-cols-2">

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <ContactInfo />
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <ContactForm />
          </motion.div>

        </div>

      </div>

    </section>
  )
}

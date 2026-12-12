import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion'

import { profile } from '../../data/profile'
import OpenToWork from './OpenToWork'

export default function AnimatedPortrait() {
  const reducedMotion = useReducedMotion()

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const smoothX = useSpring(mouseX, {
    stiffness: 150,
    damping: 20,
  })

  const smoothY = useSpring(mouseY, {
    stiffness: 150,
    damping: 20,
  })

  const rotateX = useTransform(
    smoothY,
    [-0.5, 0.5],
    [8, -8]
  )

  const rotateY = useTransform(
    smoothX,
    [-0.5, 0.5],
    [-8, 8]
  )

  function handleMouseMove(event) {
    if (
      reducedMotion ||
      event.pointerType !== 'mouse'
    ) return

    const rect =
      event.currentTarget.getBoundingClientRect()

    mouseX.set(
      (event.clientX - rect.left) / rect.width - 0.5
    )

    mouseY.set(
      (event.clientY - rect.top) / rect.height - 0.5
    )
  }

  function resetMovement() {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <div
      className="relative mx-auto w-full max-w-[380px] px-4 py-8"
      style={{ perspective: 1200 }}
      onPointerMove={handleMouseMove}
      onPointerLeave={resetMovement}
    >

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-8 rounded-full bg-brand-orange/20 blur-[80px]"
      />

      <motion.div
        animate={
          reducedMotion
            ? { y: 0 }
            : { y: [0, -10, 0] }
        }
        transition={{
          duration: 5,
          repeat: reducedMotion ? 0 : Infinity,
          ease: 'easeInOut',
        }}
        className="relative"
      >

        <motion.div
          whileHover={
            reducedMotion
              ? undefined
              : {
                  y: -20,
                  scale: 1.045,
                }
          }
          transition={{
            type: 'spring',
            stiffness: 220,
            damping: 22,
          }}
          className="relative"
        >

          <motion.div
            style={{
              rotateX: reducedMotion ? 0 : rotateX,
              rotateY: reducedMotion ? 0 : rotateY,
              transformStyle: 'preserve-3d',
              background: 'var(--brand-gradient)',
            }}
            className="portrait-hover-shadow relative rounded-3xl p-[3px]"
          >

            <img
              loading="eager"
              fetchPriority="high"
              decoding="async"
              src={profile.assets.profileImage}
              alt={profile.fullName}
              width={1016}
              height={935}
              draggable={false}
              className="relative aspect-[4/4.5] w-full select-none rounded-[21px] object-cover object-top"
            />

            <div className="absolute -bottom-3 right-0 sm:-right-4">

              <OpenToWork />

            </div>

          </motion.div>

        </motion.div>

      </motion.div>

    </div>
  )
}

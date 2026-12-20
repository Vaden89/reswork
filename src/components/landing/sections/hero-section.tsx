import { buttonStyles } from '#/components/common/button'
import { ArrowRight } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { motion } from 'motion/react'
import type { Variants } from 'motion'

const stagger: Variants = {
  animate: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
}

const fadeUp: Variants = {
  initial: { opacity: 0, y: 16 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

export const HeroSection = () => {
  return (
    <section className="w-full min-h-[70vh] sm:min-h-[calc(100dvh-var(--spacing-nav))] flex flex-col sm:justify-end hero-image">
      <motion.div
        variants={stagger}
        initial="initial"
        animate="animate"
        className="page-container flex flex-col gap-6 max-md:mt-20 pb-16 2xl:pb-24"
      >
        <motion.h1
          variants={fadeUp}
          className="max-w-2xl text-display font-bold"
        >
          Construct Your Career Advantage.
        </motion.h1>
        <motion.p
          variants={fadeUp}
          className="max-w-xl text-secondary text-heading-4"
        >
          Precision-engineered templates designed to showcase your true value,
          no design skills or formatting headaches required
        </motion.p>
        <motion.div
          variants={fadeUp}
          className="flex flex-wrap items-center gap-3"
        >
          <Link
            to="/builder/templates"
            className={buttonStyles({ size: 'lg' })}
          >
            Start building
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </motion.div>
    </section>
  )
}

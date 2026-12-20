import { ArrowRight, LayoutGrid } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { motion, useReducedMotion } from 'motion/react'

import { buttonStyles } from '#/components/common/button'

export function CTASection() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      className="page-container pb-(--section-y)"
      aria-labelledby="cta-title"
    >
      <motion.div
        className="cream-grid cream-grid--fade flex flex-col items-center text-center px-6 py-16 lg:px-8 lg:py-24 rounded-overlay border border-cream-200"
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="eyebrow text-cream-800 mb-5">Ready when you are</p>
        <h2
          id="cta-title"
          className="text-heading-1 font-semibold max-w-[18ch]"
        >
          Your next role starts with one clean page.
        </h2>
        <p className="text-body-lg text-cream-800 mt-4 max-w-120">
          Pick a template and have a finished, ATS-ready resume in minutes.
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <Link
            to="/builder/templates"
            className={buttonStyles({ size: 'lg' })}
          >
            Start building
            <ArrowRight size={16} />
          </Link>
          <Link
            to="/builder/templates"
            className={buttonStyles({
              variant: 'outline',
              size: 'lg',
              className: 'bg-surface hover:bg-cream-50',
            })}
          >
            <LayoutGrid size={16} />
            Browse templates
          </Link>
        </div>
      </motion.div>
    </section>
  )
}

import { motion, useReducedMotion } from 'motion/react'

import {
  BlocksIllustration,
  ExportIllustration,
  TemplatesIllustration,
} from '#/components/landing/icons'
import { valuePropositions } from '#/data/marketing.ts'

const illustrations = {
  templates: TemplatesIllustration,
  blocks: BlocksIllustration,
  export: ExportIllustration,
}

type Illustration = keyof typeof illustrations

const easeOut = [0.22, 1, 0.36, 1] as const

export function ValuePropositionSection() {
  return (
    <section className="page-container section-y" aria-labelledby="why-title">
      <div className="flex flex-col gap-4 lg:flex-row lg:justify-between lg:items-end lg:gap-12">
        <div>
          <p className="eyebrow text-secondary mb-4">Why Reswork</p>
          <h2 id="why-title" className="text-heading-1 font-semibold">
            Built For Performance
          </h2>
        </div>
        <p className="max-w-100 text-secondary text-body-lg">
          Engineered from the ground up to clear ATS screeners and speed up your
          job search.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-10 mt-12 lg:mt-16">
        {valuePropositions.map((item, idx) => (
          <ValuePropositionCard
            key={item.title}
            index={idx}
            illustration={item.illustration}
            text={item.title}
            description={item.description}
          />
        ))}
      </div>
    </section>
  )
}

function ValuePropositionCard({
  index,
  illustration,
  text,
  description,
}: {
  index: number
  illustration: Illustration
  text: string
  description: string
}) {
  const reduceMotion = useReducedMotion()
  const Art = illustrations[illustration]

  return (
    <motion.article
      className="group w-full flex flex-col gap-5"
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: easeOut, delay: index * 0.08 }}
    >
      <div
        aria-hidden="true"
        className="relative w-full aspect-square grid place-items-center overflow-hidden rounded-card cream-grid"
      >
        <Art />
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="text-heading-3 font-semibold">{text}</h3>
        <p className="text-secondary text-lg">{description}</p>
      </div>
    </motion.article>
  )
}

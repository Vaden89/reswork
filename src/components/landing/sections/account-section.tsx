import { motion, useReducedMotion } from 'motion/react'

import { FolderIllustration } from '#/components/landing/icons'
import { accountBenefits } from '#/data/marketing.ts'

export function AccountSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      className="section-y page-container grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16"
      aria-labelledby="account-title"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="eyebrow text-secondary mb-4">Account</p>
        <h2
          id="account-title"
          className="text-heading-1 font-semibold max-w-[16ch]"
        >
          Your resumes, on your device or everywhere you go.
        </h2>
        <p className="text-secondary text-body-lg max-w-lg mt-5">
          Work locally in this browser with full editing and export, or use a
          free account to back up your resumes and access them across devices.
        </p>

        <ul className="flex flex-col mt-8 max-w-lg border-t border-border">
          {accountBenefits.map((benefit) => (
            <li
              key={benefit.title}
              className="flex flex-col gap-1 py-4 border-b border-border"
            >
              <strong className="font-semibold">{benefit.title}</strong>
              <span className="text-secondary text-[0.9375rem]">
                {benefit.description}
              </span>
            </li>
          ))}
        </ul>
      </motion.div>

      <FolderIllustration />
    </section>
  )
}

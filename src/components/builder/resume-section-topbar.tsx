import { useState } from 'react'
import { Button } from '../common/button'
import { ChevronDown } from 'lucide-react'
import { capitalizeFirst } from '#/utils/string'
import { AnimatePresence, motion } from 'motion/react'
import { RESUME_SECTIONS } from '#/data/templates/sections'

import type { Variants } from 'motion'
import type { SectionId } from '#/data/templates/sections'

interface ResumeSectionTopBarProps {
  activeSection: SectionId
  isPreviewVisible: boolean
  setActiveSection: (section: SectionId) => void
  setIsPreviewVisible: (visible: boolean) => void
}

export function ResumeSectionTopBar({
  activeSection,
  setActiveSection,
  isPreviewVisible,
  setIsPreviewVisible,
}: ResumeSectionTopBarProps) {
  return (
    <div className="w-full flex sm:hidden items-center justify-between py-3 px-2 border-border border-b">
      <SectionDropDown
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />
      <Button
        variants="ghost"
        size="sm"
        text={isPreviewVisible ? 'HIDE PREVIEW' : 'PREVIEW'}
        onClick={() => setIsPreviewVisible(!isPreviewVisible)}
      />
    </div>
  )
}

const listVariant: Variants = {
  initial: {
    opacity: 0,
    y: -8,
    transition: { when: 'afterChildren' },
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 500,
      damping: 40,
      delayChildren: 0.05,
      staggerChildren: 0.04,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: {
      duration: 0.15,
      staggerChildren: 0.03,
      staggerDirection: -1,
    },
  },
}

const itemVariant: Variants = {
  initial: { opacity: 0, x: -8 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -8 },
}

function SectionDropDown({
  activeSection,
  setActiveSection,
}: Pick<ResumeSectionTopBarProps, 'activeSection' | 'setActiveSection'>) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((p) => !p)}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        className="flex h-8 items-center gap-5 font-medium"
      >
        <span className="w-24 text-left">{capitalizeFirst(activeSection)}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        >
          <ChevronDown size={18} />
        </motion.span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-(--z-dropdown)"
            />
            <motion.div
              variants={listVariant}
              initial="initial"
              animate="animate"
              exit="exit"
              className="absolute top-full left-0 z-(--z-dropdown) mt-2 w-48 origin-top rounded-overlay border border-border bg-surface p-2 shadow-popover"
            >
              {RESUME_SECTIONS.map((item) => {
                const Icon = item.icon
                const isActive = activeSection === item.id
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    variants={itemVariant}
                    onClick={() => {
                      setActiveSection(item.id)
                      setIsOpen(false)
                    }}
                    className={`flex w-full items-center gap-3 rounded-control px-3 py-2.5 text-left text-sm transition-colors ${
                      isActive
                        ? 'bg-primary text-white font-medium'
                        : 'text-primary hover:bg-surface-hover'
                    }`}
                  >
                    <Icon size={18} className="shrink-0" />
                    <span>{item.label}</span>
                  </motion.button>
                )
              })}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

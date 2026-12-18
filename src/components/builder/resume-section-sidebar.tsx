import { RESUME_SECTIONS } from '#/data/templates/sections'
import { ChevronLeft, ChevronRight, Eye, SquarePen } from 'lucide-react'

import type { Dispatch, SetStateAction } from 'react'
import type { SectionId } from '#/data/templates/sections'

interface ResumeSectionSidebarProps {
  activeSection: SectionId
  isOpen: boolean
  isPreviewVisible: boolean
  onToggle: () => void
  setActiveSection: Dispatch<SetStateAction<SectionId>>
  setIsPreviewVisible: (visible: boolean) => void
}

export function ResumeSectionSideBar({
  activeSection,
  isOpen,
  isPreviewVisible,
  onToggle,
  setActiveSection,
  setIsPreviewVisible,
}: ResumeSectionSidebarProps) {
  return (
    <div
      className={`${isOpen ? 'w-48 px-3' : 'w-15 px-2'}  shrink-0 transition-[width] duration-(--duration-base) ease-out-quint hidden sm:flex flex-col border-r border-border py-8`}
    >
      <div
        className={`flex ${isOpen ? 'items-center justify-between' : 'justify-center'}`}
      >
        {isOpen && (
          <div className="flex flex-col">
            <span className="text-heading-4 font-semibold">Editor</span>
            <span className="text-sm text-secondary">Resume Section</span>
          </div>
        )}
        <button
          type="button"
          onClick={onToggle}
          aria-label={isOpen ? 'Collapse sidebar' : 'Expand sidebar'}
          className="flex size-8 items-center justify-center rounded-control text-secondary transition-colors hover:bg-surface-hover hover:text-primary"
        >
          {isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
        </button>
      </div>
      <div className="mt-10 flex flex-col gap-1 w-full">
        {RESUME_SECTIONS.map((item) => {
          const Icon = item.icon
          const isActive = activeSection === item.id
          return (
            <button
              type="button"
              key={item.id}
              aria-current={isActive ? 'page' : undefined}
              aria-label={isOpen ? undefined : item.label}
              title={isOpen ? undefined : item.label}
              onClick={() => {
                setActiveSection(item.id)
                setIsPreviewVisible(false)
              }}
              className={`w-full h-11 rounded-control flex items-center text-sm transition-colors ${
                isOpen ? 'gap-3 px-4' : 'justify-center px-0'
              } ${isActive ? 'bg-primary text-white font-medium' : 'text-primary hover:bg-surface-hover'}`}
            >
              <Icon size={18} className="shrink-0" />
              {isOpen && <span>{item.label}</span>}
            </button>
          )
        })}
      </div>
      <button
        type="button"
        aria-label={isPreviewVisible ? 'Edit' : 'Preview'}
        onClick={() => setIsPreviewVisible(!isPreviewVisible)}
        className={`mt-auto lg:hidden w-full h-11 rounded-control flex items-center text-sm text-primary transition-colors hover:bg-surface-hover ${
          isOpen ? 'gap-3 px-4' : 'justify-center px-0'
        }`}
      >
        {isPreviewVisible ? (
          <SquarePen size={18} className="shrink-0" />
        ) : (
          <Eye size={18} className="shrink-0" />
        )}
        {isOpen && <span>{isPreviewVisible ? 'Edit' : 'Preview'}</span>}
      </button>
    </div>
  )
}

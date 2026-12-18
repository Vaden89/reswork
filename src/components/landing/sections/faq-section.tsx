import { cn } from '#/utils/cn'
import { Plus } from 'lucide-react'
import { useState } from 'react'

export function FAQSection() {
  const FAQS = [
    {
      question: 'Is Reswork free? ',
      answer:
        'Yes. Building, previewing and exporting resumes is free. AI rewrites use tokens, and every new account starts with a free allowance. ',
    },
    {
      question: 'Do I need an account to start? ',
      answer:
        'No. You can build and export as a guest. Your work is saved in this browser; create an account when you want it synced across devices. ',
    },
    {
      question: 'Will my resume get past applicant tracking systems?',
      answer:
        "Templates use a clear reading order, standard section headings and a real text layer in the PDF, which is what ATS parsers rely on. No layout can promise an interview, but yours won't be filtered out for formatting. ",
    },
    {
      question: 'What does the AI actually change? ',
      answer:
        'Only the bullet you ask it to refine. It rewrites duties as achievement-led lines with active verbs and clear metrics, and you can edit the result like any other text. ',
    },
    {
      question: 'Where is my data stored? ',
      answer:
        "Guest resumes stay in your browser. With an account, they're stored in the cloud so you can open them on any device. ",
    },
  ]

  return (
    <section
      className="page-container section-y grid sm:grid-cols-2 items-start"
      aria-labelledby="faq-title"
    >
      <div className="flex flex-col gap-4 sm:sticky top-6 self-start">
        <div>
          <p className="eyebrow text-secondary mb-4">FAQ</p>
          <h2 id="faq-title" className="text-heading-1 font-semibold">
            Questions, <br className="hidden sm:flex" /> Answered
          </h2>
        </div>
        <p className="max-w-100 text-secondary text-body-lg">
          Can&apos;t find what you need?{' '}
          <a
            href="mailto:isaacshosanya89@gmail.com"
            className="underline text-black underline-offset-2 cursor-pointer"
          >
            Contact support
          </a>{' '}
        </p>
      </div>
      <div className="flex flex-col gap-2 mt-10">
        {FAQS.map((item, index) => {
          return (
            <FAQCard
              key={index}
              answer={item.answer}
              question={item.question}
            />
          )
        })}
      </div>
    </section>
  )
}

function FAQCard({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border-t border-border py-4">
      <button
        aria-expanded={isOpen}
        onClick={() => setIsOpen((p) => !p)}
        className="w-full flex items-center justify-between gap-4"
      >
        <span className="text-start text-heading-4 font-medium">
          {question}
        </span>
        <Plus
          size={20}
          className={cn(
            'shrink-0 transition-[rotate,colors] duration-(--duration-base)',
            isOpen && 'rotate-45 text-secondary',
          )}
        />
      </button>
      <div
        aria-hidden={!isOpen}
        className={cn(
          'grid transition-[grid-template-rows] duration-(--duration-slow) ease-out-quint',
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <div className="overflow-hidden">
          <p className="text-secondary text-body-lg mt-4">{answer}</p>
        </div>
      </div>
    </div>
  )
}

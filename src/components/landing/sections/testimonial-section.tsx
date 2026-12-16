import { Quote } from 'lucide-react'

import { testimonials } from '#/data/marketing.ts'
import { cn } from '#/utils/cn'

type Testimonial = (typeof testimonials)[number]

const avatarTones = [
  'bg-cream-200 text-cream-800',
  'bg-accent-soft text-accent',
  'bg-surface-muted text-primary',
]

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .replace(/[^A-Za-z]/g, '')
    .slice(0, 2)
    .toUpperCase()
}

export function TestimonialSection() {
  const [featured, ...rest] = testimonials

  return (
    <section
      className="page-container section-y"
      aria-labelledby="testimonials-title"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:justify-between lg:items-end lg:gap-12">
        <div>
          <p className="eyebrow text-secondary mb-4">Testimonials</p>
          <h2 id="testimonials-title" className="text-heading-1 font-semibold">
            From Blank Page to Booked Interview
          </h2>
        </div>
        <p className="max-w-100 text-secondary text-body-lg">
          What people say after building their resume with Reswork.
        </p>
      </div>

      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mt-12 lg:mt-16">
        <TestimonialCard testimonial={featured} toneIndex={0} featured />
        {rest.map((testimonial, idx) => (
          <TestimonialCard
            key={testimonial.name}
            testimonial={testimonial}
            toneIndex={idx + 1}
          />
        ))}
      </div>
    </section>
  )
}

function TestimonialCard({
  testimonial,
  toneIndex,
  featured = false,
}: {
  testimonial: Testimonial
  toneIndex: number
  featured?: boolean
}) {
  return (
    <figure
      className={cn(
        'flex flex-col rounded-card border transition-colors duration-(--duration-base)',
        featured
          ? 'gap-5 p-8 md:col-span-2 lg:row-span-2 lg:p-10 bg-cream-100 border-cream-200 hover:border-cream-300'
          : 'justify-between gap-8 p-7 bg-surface border-border hover:border-border-strong',
      )}
    >
      {featured && (
        <Quote size={32} className="text-cream-500" aria-hidden="true" />
      )}
      <blockquote
        className={cn('text-primary', featured && 'text-heading-3 font-medium')}
      >
        “{testimonial.text}”
      </blockquote>
      <figcaption
        className={cn(
          'flex items-center gap-3 text-sm',
          featured && 'mt-auto pt-4',
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            'inline-grid place-items-center size-10 shrink-0 rounded-full text-[0.8125rem] font-semibold',
            avatarTones[toneIndex % avatarTones.length],
          )}
        >
          {getInitials(testimonial.name)}
        </span>
        <span className="flex flex-col">
          <strong className="font-semibold">{testimonial.name}</strong>
          <span className="text-secondary">{testimonial.role}</span>
        </span>
      </figcaption>
    </figure>
  )
}

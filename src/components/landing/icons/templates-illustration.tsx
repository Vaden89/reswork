import { motion, useReducedMotion } from 'motion/react'

import { cn } from '#/utils/cn'
import { Sk, sheetClassName } from './resume-skeleton'

const easeOut = [0.22, 1, 0.36, 1] as const

export function TemplatesIllustration() {
  return (
    <>
      <SheetEntrance delay={0}>
        <div
          className={cn(
            sheetClassName,
            'bg-cream-50 transform-[translate(-22%,4%)_rotate(-7deg)] group-hover:transform-[translate(-28%,2%)_rotate(-10deg)]',
          )}
        >
          <Sk variant="name" center />
          <Sk variant="meta" center />
          <Sk variant="rule" />
          <Sk variant="line" />
          <Sk variant="short" />
          <Sk variant="rule" />
          <Sk variant="line" />
          <Sk variant="line" />
          <Sk variant="short" />
        </div>
      </SheetEntrance>

      <SheetEntrance delay={0.12}>
        <div
          className={cn(
            sheetClassName,
            'transform-[translate(14%,-2%)_rotate(4deg)] group-hover:transform-[translate(20%,-5%)_rotate(6deg)]',
          )}
        >
          <Sk variant="name" />
          <Sk variant="meta" />
          <Sk variant="heading" />
          <Sk variant="line" />
          <Sk variant="line" />
          <Sk variant="short" />
          <Sk variant="heading" />
          <Sk variant="line" />
          <Sk variant="short" />
          <Sk variant="heading" />
          <span className="flex flex-wrap gap-1">
            {Array.from({ length: 4 }, (_, i) => (
              <span
                key={i}
                className="w-[22%] h-2 rounded-full bg-accent-soft"
              />
            ))}
          </span>
        </div>
      </SheetEntrance>
    </>
  )
}

function SheetEntrance({
  delay,
  children,
}: {
  delay: number
  children: React.ReactNode
}) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className="absolute inset-0 grid place-items-center *:w-[54%] *:aspect-[1/1.3] *:shadow-popover *:transition-transform *:duration-600 *:ease-out-quint)"
      initial={reduceMotion ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{
        opacity: { duration: 0.7, ease: easeOut, delay },
        y: { duration: 0.9, ease: easeOut, delay },
      }}
    >
      {children}
    </motion.div>
  )
}

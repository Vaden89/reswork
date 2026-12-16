import { useEffect } from 'react'
import { useAnimate, useInView, useReducedMotion } from 'motion/react'

type Animate = ReturnType<typeof useAnimate>[1]

export function useInViewSequence<T extends Element>(
  sequence: (animate: Animate, instant: boolean) => Promise<unknown>,
) {
  const [scope, animate] = useAnimate<T>()
  const inView = useInView(scope, { once: true, amount: 0.4 })
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!inView) return
    void sequence(animate, !!reduceMotion)
  }, [inView])

  return scope
}

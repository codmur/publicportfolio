import { useRef, type ReactNode } from 'react'
import { motion, useScroll } from 'motion/react'

/** Lista con una línea lateral que se dibuja a medida que se hace scroll. */
export function GrowingLine({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.55'] })

  return (
    <div ref={ref} className="relative space-y-8 border-l border-border/80 pl-4">
      <motion.span
        aria-hidden
        className="absolute -left-px top-0 h-full w-px origin-top bg-primary"
        style={{ scaleY: scrollYProgress }}
      />
      {children}
    </div>
  )
}

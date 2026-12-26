import type { PointerEvent, ReactNode } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'

const MAX_DEGREES = 9
const spring = { stiffness: 160, damping: 18 }

/** Inclina su contenido en 3D siguiendo al ratón. No reacciona al tacto. */
export function TiltFrame({ children, className }: { children: ReactNode; className?: string }) {
  const reducedMotion = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-MAX_DEGREES, MAX_DEGREES]), spring)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [MAX_DEGREES, -MAX_DEGREES]), spring)

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - box.left) / box.width - 0.5)
    y.set((event.clientY - box.top) / box.height - 0.5)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <div className="perspective-[900px]" onPointerMove={handleMove} onPointerLeave={reset}>
      <motion.div className={className} style={{ rotateX, rotateY }}>
        {children}
      </motion.div>
    </div>
  )
}

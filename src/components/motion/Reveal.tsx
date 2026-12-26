import { motion, type HTMLMotionProps } from 'motion/react'

const offsets = {
  up: { y: 28 },
  left: { x: 32 },
  right: { x: -32 },
  zoom: { scale: 0.94 },
} as const

interface RevealProps extends HTMLMotionProps<'div'> {
  /** Hacia dónde se mueve al entrar en pantalla. */
  from?: keyof typeof offsets
  /** Retraso en segundos, para escalonar elementos de una misma fila. */
  delay?: number
}

/**
 * Muestra su contenido la primera vez que entra en pantalla.
 *
 * `data-reveal` permite dejarlo visible si no hay JavaScript (ver el
 * `<noscript>` de la home). El movimiento reducido lo gestiona `MotionConfig`.
 */
export function Reveal({ from = 'up', delay = 0, ...props }: RevealProps) {
  return (
    <motion.div
      data-reveal
      initial={{ opacity: 0, ...offsets[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    />
  )
}

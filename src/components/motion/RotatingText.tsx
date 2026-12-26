import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

const INTERVAL_MS = 2600

/**
 * Recorre `phrases` una sola vez y termina en la primera. No es un bucle a
 * propósito: el texto que se mueve sin parar distrae y WCAG 2.2.2 exigiría un
 * botón de pausa. La primera frase debe ser la más larga, porque reserva el
 * hueco y evita saltos de maquetación.
 */
export function RotatingText({ phrases, className }: { phrases: string[]; className?: string }) {
  const reducedMotion = useReducedMotion()
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (reducedMotion || step >= phrases.length) return
    const timer = setTimeout(() => setStep(step + 1), INTERVAL_MS)
    return () => clearTimeout(timer)
  }, [step, phrases.length, reducedMotion])

  const phrase = phrases[step % phrases.length]

  return (
    <span className="relative block">
      {/* Reserva el espacio y es lo único que leen buscadores y lectores. */}
      <span className="opacity-0">{phrases[0]}</span>
      <span aria-hidden className="absolute inset-0">
        <AnimatePresence initial={false}>
          <motion.span
            key={phrase}
            className={`absolute inset-x-0 top-0 pb-[0.15em] ${className ?? ''}`}
            initial={{ opacity: 0, y: '40%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-40%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {phrase}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  )
}

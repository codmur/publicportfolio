import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import type { Waves } from './waves'

/**
 * Fondo del hero: luces de color y un mar de puntos en 3D, por el Mar
 * Menor. Sin WebGL queda la malla quieta, que es una imagen.
 */
export function HeroBackdrop({ paused }: { paused: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wavesRef = useRef<Waves | null>(null)
  const pausedRef = useRef(paused)
  const reducedMotion = useReducedMotion()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    import('./waves')
      .then(({ createWaves }) => {
        if (cancelled || !canvasRef.current) return
        wavesRef.current = createWaves(canvasRef.current, Boolean(reducedMotion), pausedRef.current)
        setReady(true)
      })
      .catch(() => setReady(false))

    return () => {
      cancelled = true
      wavesRef.current?.dispose()
      wavesRef.current = null
    }
  }, [reducedMotion])

  useEffect(() => {
    pausedRef.current = paused
    wavesRef.current?.setPaused(paused)
  }, [paused])

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Luces de agua: arriba, tras la foto y en el horizonte. */}
      <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_12%_0%,oklch(72%_0.1_190/0.2),transparent_70%),radial-gradient(45%_60%_at_82%_38%,oklch(62%_0.1_205/0.2),transparent_72%),radial-gradient(70%_30%_at_55%_78%,oklch(70%_0.1_190/0.18),transparent_75%)]" />
      {/* En escritorio se apaga a la izquierda, donde va el texto. */}
      <div className="absolute inset-x-0 bottom-0 h-[62%] [mask-image:linear-gradient(to_bottom,transparent,#000_35%,#000_70%,transparent)] lg:[mask-composite:intersect] lg:[mask-image:linear-gradient(to_bottom,transparent,#000_35%,#000_70%,transparent),linear-gradient(to_right,transparent_38%,#000_72%)]">
        {/*
          Primer fotograma de la malla: se ve desde que carga la página y se
          queda si no hay WebGL. La cámara encuadra por altura, así que al
          escalarlo también por altura coincide con el lienzo. Si cambia
          waves.ts hay que volver a capturarlo.
        */}
        <div
          className={`absolute inset-0 bg-[url(/hero-malla-light.webp)] bg-[length:auto_100%] bg-center bg-no-repeat transition-opacity duration-1000 dark:bg-[url(/hero-malla-dark.webp)] ${ready ? 'opacity-0' : ''}`}
        />
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}
        />
      </div>
      {/* Funde el final con la sección siguiente. */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
    </div>
  )
}

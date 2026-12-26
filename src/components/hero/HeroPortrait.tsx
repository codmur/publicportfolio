import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { Pause, Play } from 'lucide-react'
import type { HeroScene } from './scene'

/**
 * Foto rodeada de los logos en 3D, sobre unos contenedores que se despliegan.
 *
 * Three.js se descarga aparte cuando la página ya se ve. Si falla, o no hay
 * WebGL, queda la foto con su halo, que no depende de JavaScript.
 */
interface Props {
  paused: boolean
  onTogglePaused: () => void
}

export function HeroPortrait({ paused, onTogglePaused }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const photoRef = useRef<HTMLImageElement>(null)
  const sceneRef = useRef<HeroScene | null>(null)
  const reducedMotion = useReducedMotion()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    import('./scene')
      .then(({ createHeroScene }) => {
        if (cancelled || !canvasRef.current || !photoRef.current) return
        sceneRef.current = createHeroScene({
          canvas: canvasRef.current,
          photo: photoRef.current,
          still: Boolean(reducedMotion),
        })
        setReady(true)
      })
      .catch(() => setReady(false))

    return () => {
      cancelled = true
      sceneRef.current?.dispose()
      sceneRef.current = null
    }
  }, [reducedMotion])

  useEffect(() => {
    sceneRef.current?.setPaused(paused)
  }, [paused, ready])

  return (
    <div className="relative mx-auto w-full max-w-[16.5rem] pb-[22%] sm:max-w-[21rem] lg:w-[90%] lg:max-w-[23rem]">
      {/* Halo: separa la ropa oscura del fondo en el tema oscuro. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-[-12%] bottom-[-4%] top-[-6%] rounded-full bg-[radial-gradient(closest-side,oklch(72%_0.15_235/0.6),oklch(62%_0.17_265/0.28)_55%,transparent)] blur-xl"
      />
      {/* Disco sobre el que se apoya la foto; su curva inferior la recorta. */}
      <div className="relative overflow-hidden rounded-b-[50%_44%]">
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 top-[12%] rounded-[50%] bg-[linear-gradient(160deg,oklch(80%_0.13_220),oklch(58%_0.19_265))]"
        />
        {/* Imagen LCP: se prioriza y nunca se difiere. */}
        <img
          ref={photoRef}
          src="/profile-hero.webp"
          alt="Juan Peñalver, desarrollador web full stack en Murcia"
          width={1000}
          height={941}
          fetchPriority="high"
          decoding="async"
          className="relative block h-auto w-full select-none"
          draggable={false}
        />
      </div>
      <canvas
        ref={canvasRef}
        aria-hidden
        className={`pointer-events-none absolute left-[-24%] top-[-22%] h-[140%] w-[148%] transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}
      />
      {ready && !reducedMotion && (
        <button
          type="button"
          onClick={onTogglePaused}
          aria-label={paused ? 'Reanudar la animación' : 'Pausar la animación'}
          className="absolute bottom-0 right-0 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-surface/70 text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
        >
          {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
        </button>
      )}
    </div>
  )
}

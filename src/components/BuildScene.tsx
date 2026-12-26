import { type CSSProperties, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { useT } from '#/i18n'

/** Cada línea de código: sangría y trozos de color `[ancho, color]`. */
const code: { indent: number; parts: [number, string][] }[] = [
  { indent: 0, parts: [[70, '#f3d92b'], [120, '#e8f6f5']] },
  { indent: 1, parts: [[96, '#5fd4c9'], [62, '#8fa9ad']] },
  { indent: 2, parts: [[54, '#f3d92b'], [142, '#e8f6f5']] },
  { indent: 2, parts: [[118, '#5fd4c9'], [40, '#8fa9ad']] },
  { indent: 1, parts: [[150, '#e8f6f5']] },
  { indent: 0, parts: [[88, '#f3d92b'], [70, '#5fd4c9']] },
]

const at = (seconds: number) => ({ '--at': `${seconds}s` }) as CSSProperties

/**
 * Del código al servidor: se escribe, la pantalla se monta y se despliega.
 * Sólo SVG y CSS (`.build` en styles.css), sin textos que traducir. Con
 * movimiento reducido se ve terminada; si no, tiene botón de pausa.
 */
export function BuildScene({ className = '' }: { className?: string }) {
  const { about, hero } = useT()
  const [paused, setPaused] = useState(false)

  return (
    <div
      className={`build relative overflow-hidden bg-[#06303a] ${className}`}
      data-paused={paused || undefined}
    >
      <svg viewBox="0 0 800 800" role="img" aria-label={about.sceneAlt} className="block h-full w-full">
        <defs>
          <pattern id="build-dots" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="16" cy="16" r="2" fill="#5fd4c9" opacity="0.22" />
          </pattern>
        </defs>
        <rect width="800" height="800" fill="url(#build-dots)" />

        {/* Cables hasta el servidor */}
        <g fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M190 400v110q0 30 30 30h90q30 0 30 30v60" stroke="#1d5d68" />
          <path d="M560 540v60q0 30-30 30h-70" stroke="#1d5d68" />
          <path className="build-pulse" style={at(3.6)} pathLength="100" d="M190 400v110q0 30 30 30h90q30 0 30 30v60" stroke="#f3d92b" />
          <path className="build-pulse" style={at(4)} pathLength="100" d="M560 540v60q0 30-30 30h-70" stroke="#5fd4c9" />
        </g>

        {/* Editor */}
        <rect x="64" y="72" width="440" height="332" rx="24" fill="#031b21" stroke="#1d5d68" strokeWidth="3" />
        <g fill="#1d5d68">
          <circle cx="98" cy="106" r="8" />
          <circle cx="124" cy="106" r="8" />
          <circle cx="150" cy="106" r="8" />
        </g>
        {code.map(({ indent, parts }, row) => {
          let x = 98 + indent * 30
          return parts.map(([width, color], i) => {
            const left = x
            x += width + 14
            return (
              <rect
                key={`${row}-${left}`}
                className="build-type"
                style={at(row * 0.4 + i * 0.18)}
                x={left}
                y={148 + row * 38}
                width={width}
                height="14"
                rx="7"
                fill={color}
              />
            )
          })
        })}
        <rect className="build-caret" x="290" y="334" width="5" height="22" fill="#f3d92b" />

        {/* Pantalla que se va montando */}
        <rect x="372" y="246" width="364" height="296" rx="24" fill="#f7fbfa" stroke="#06303a" strokeWidth="10" />
        <rect className="build-pop" style={at(1.2)} x="400" y="274" width="308" height="22" rx="11" fill="#cfe3e3" />
        <rect className="build-pop" style={at(1.6)} x="400" y="318" width="124" height="112" rx="16" fill="#f3d92b" />
        <g className="build-pop" style={at(2)} fill="#0b4a55">
          <rect x="544" y="324" width="164" height="18" rx="9" />
          <rect x="544" y="356" width="130" height="12" rx="6" opacity="0.45" />
          <rect x="544" y="380" width="148" height="12" rx="6" opacity="0.45" />
        </g>
        <rect className="build-pop" style={at(2.4)} x="544" y="410" width="96" height="32" rx="16" fill="#0b7a8a" />
        <g className="build-pop" style={at(2.8)} fill="#cfe3e3">
          <rect x="400" y="458" width="92" height="52" rx="12" />
          <rect x="508" y="458" width="92" height="52" rx="12" />
          <rect x="616" y="458" width="92" height="52" rx="12" />
        </g>

        {/* Servidor */}
        {[0, 1].map((unit) => (
          <g key={unit} transform={`translate(0 ${unit * 66})`}>
            <rect x="170" y="626" width="460" height="56" rx="14" fill="#0b4a55" stroke="#2a8a93" strokeWidth="3" />
            <path d="M200 654h120" stroke="#2a8a93" strokeWidth="6" strokeLinecap="round" strokeDasharray="1 16" />
            {[0, 1, 2, 3].map((led) => (
              <circle
                key={led}
                className="build-led"
                style={at(4.6 + unit * 0.3 + led * 0.12)}
                cx={500 + led * 32}
                cy="654"
                r="8"
                fill={led % 2 ? '#5fd4c9' : '#f3d92b'}
              />
            ))}
          </g>
        ))}

        {/* Publicado */}
        <g className="build-pop" style={at(5.3)}>
          <circle cx="648" cy="622" r="38" fill="#f3d92b" stroke="#06303a" strokeWidth="8" />
          <path d="M631 623l12 13 23-26" fill="none" stroke="#06303a" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? hero.resume : hero.pause}
        className="absolute bottom-3 right-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#031b21]/80 text-white transition-colors hover:bg-[#031b21] focus-visible:outline-2 focus-visible:outline-white motion-reduce:hidden"
      >
        {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
      </button>
    </div>
  )
}

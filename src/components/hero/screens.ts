import { AI_ICONS, DEVICON, loadLogo } from './logos'

/** Lienzo de la pantalla del portátil, en píxeles. */
export const SCREEN_WIDTH = 960
export const SCREEN_HEIGHT = 600
/** Lo que dura cada pantalla, en segundos. */
export const SCENE_TIME = 5
const FADE = 0.35

type Ctx = CanvasRenderingContext2D
type Logos = Partial<Record<keyof typeof LOGOS, HTMLImageElement>>

const LOGOS = {
  dokploy: { url: '/tech/dokploy.svg', ink: '#ffffff' },
  nginx: { url: '/tech/nginx.svg', ink: '#111111' },
  node: { url: `${DEVICON}/nodejs/nodejs-original.svg`, ink: '#111111' },
  postgres: { url: `${DEVICON}/postgresql/postgresql-original.svg`, ink: '#111111' },
  n8n: { url: `${AI_ICONS}/n8n-color.svg`, ink: '#111111' },
}

const INK = '#031b21'
const PANEL = '#0b3a45'
const LINE = '#1d5d68'
const TEAL = '#5fd4c9'
const LEMON = '#f3d92b'
const PAPER = '#f5faf9'
const MIST = '#cfe3e3'

const clamp = (value: number) => Math.min(Math.max(value, 0), 1)
const ease = (t: number) => 1 - (1 - t) ** 3
/** Avance de 0 a 1 de algo que empieza en `start` y dura `time`. */
const step = (t: number, start: number, time = 0.45) => ease(clamp((t - start) / time))

function box(ctx: Ctx, color: string, x: number, y: number, w: number, h: number, r = h / 2) {
  if (w <= 0 || h <= 0) return
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
  ctx.fill()
}

/** Como `box`, pero la pieza crece desde su centro mientras aparece. */
function pop(ctx: Ctx, p: number, x: number, y: number, w: number, h: number, draw: () => void) {
  if (p <= 0) return
  const size = 0.7 + 0.3 * p
  ctx.save()
  ctx.globalAlpha *= p
  ctx.translate(x + w / 2, y + h / 2)
  ctx.scale(size, size)
  ctx.translate(-x - w / 2, -y - h / 2)
  draw()
  ctx.restore()
}

function dot(ctx: Ctx, color: string, x: number, y: number, r: number) {
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
}

function gem(ctx: Ctx, x: number, y: number, size: number, color: string) {
  ctx.fillStyle = color
  for (const [top, bottom] of [
    [-1, 0.22],
    [0.42, 1],
  ]) {
    ctx.beginPath()
    if (top === -1) {
      ctx.moveTo(x, y - size)
      ctx.lineTo(x + size * 0.6, y)
      ctx.lineTo(x, y + size * bottom + size * 0.12)
      ctx.lineTo(x - size * 0.6, y)
    } else {
      ctx.moveTo(x - size * 0.6, y + size * 0.16)
      ctx.lineTo(x, y + size * 0.5)
      ctx.lineTo(x + size * 0.6, y + size * 0.16)
      ctx.lineTo(x, y + size)
    }
    ctx.fill()
  }
}

const CODE: [number, [number, string][]][] = [
  [0, [[110, LEMON], [190, PAPER]]],
  [1, [[150, TEAL], [90, '#8fa9ad']]],
  [2, [[84, LEMON], [230, PAPER]]],
  [2, [[190, TEAL], [64, '#8fa9ad']]],
  [2, [[120, LEMON], [150, TEAL]]],
  [1, [[240, PAPER]]],
  [0, [[140, LEMON], [110, TEAL]]],
]

/** El código se escribe a la izquierda y la web se monta a la derecha. */
function web(ctx: Ctx, t: number) {
  box(ctx, INK, 0, 0, SCREEN_WIDTH, SCREEN_HEIGHT, 0)
  CODE.forEach(([indent, parts], row) => {
    let x = 44 + indent * 36
    parts.forEach(([width, color], i) => {
      box(ctx, color, x, 84 + row * 66, width * 0.86 * step(t, 0.1 + row * 0.26 + i * 0.12, 0.25), 22)
      x += width * 0.86 + 18
    })
  })
  const shown = step(t, 0.5, 0.6)
  ctx.save()
  ctx.translate((1 - shown) * 520, 0)
  box(ctx, PAPER, 452, 44, 470, 512, 28)
  box(ctx, MIST, 484, 76, 120, 24)
  for (let i = 0; i < 3; i++) box(ctx, MIST, 742 + i * 52, 76, 36, 24)
  pop(ctx, step(t, 1), 484, 130, 406, 190, () => box(ctx, LEMON, 484, 130, 406, 190, 22))
  pop(ctx, step(t, 1.35), 512, 160, 220, 60, () => {
    box(ctx, INK, 512, 164, 230, 26)
    box(ctx, INK, 512, 204, 160, 26)
  })
  const press = 1 - 0.12 * Math.sin(clamp((t - 3) / 0.3) * Math.PI)
  pop(ctx, step(t, 1.7) * press, 512, 254, 130, 42, () => box(ctx, '#0b7a8a', 512, 254, 130, 42))
  for (let i = 0; i < 3; i++) {
    const x = 484 + i * 139
    pop(ctx, step(t, 2 + i * 0.16), x, 348, 128, 176, () => {
      box(ctx, '#e3efef', x, 348, 128, 176, 18)
      box(ctx, [TEAL, '#0b7a8a', LEMON][i], x + 14, 362, 100, 78, 12)
      box(ctx, '#9bbcbf', x + 14, 458, 90, 14)
      box(ctx, '#9bbcbf', x + 14, 484, 60, 14)
    })
  }
  ctx.restore()
  // El cursor llega al botón y lo pulsa.
  const move = step(t, 2.3, 0.7)
  if (move > 0) {
    ctx.save()
    ctx.translate(900 - move * 300, 540 - move * 262)
    ctx.scale(1.7, 1.7)
    ctx.beginPath()
    for (const [x, y] of [[0, 0], [0, 30], [8, 23], [14, 35], [20, 32], [14, 20], [24, 20]]) ctx.lineTo(x, y)
    ctx.closePath()
    ctx.fillStyle = INK
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = 3
    ctx.stroke()
    ctx.fill()
    ctx.restore()
  }
}

/** Una pregunta y su respuesta, que se escribe y cita sus fuentes. */
function chat(ctx: Ctx, t: number) {
  box(ctx, '#062a33', 0, 0, SCREEN_WIDTH, SCREEN_HEIGHT, 0)
  pop(ctx, step(t, 0.3), 440, 60, 460, 108, () => {
    box(ctx, LEMON, 440, 60, 460, 108, 34)
    box(ctx, INK, 476, 88, 380, 18)
    box(ctx, INK, 476, 122, 250, 18)
  })
  const answer = step(t, 1)
  pop(ctx, answer, 60, 210, 84, 84, () => {
    dot(ctx, TEAL, 102, 252, 42)
    ctx.fillStyle = INK
    ctx.beginPath()
    for (let i = 0; i < 8; i++) {
      const r = i % 2 ? 8 : 27
      const a = (i * Math.PI) / 4 + t * 0.6
      ctx.lineTo(102 + Math.cos(a) * r, 252 + Math.sin(a) * r)
    }
    ctx.fill()
  })
  pop(ctx, answer, 172, 210, 640, 330, () => {
    box(ctx, PANEL, 172, 210, 640, 330, 34)
    if (t < 1.9) {
      for (let i = 0; i < 3; i++) dot(ctx, TEAL, 222 + i * 40, 262 - Math.max(0, Math.sin(t * 9 - i)) * 12, 11)
    }
    ;[540, 500, 560, 380].forEach((width, i) => {
      box(ctx, i === 2 ? TEAL : PAPER, 212, 250 + i * 46, width * step(t, 1.9 + i * 0.35, 0.4), 20)
    })
  })
  for (let i = 0; i < 3; i++) {
    const x = 212 + i * 150
    pop(ctx, step(t, 3.3 + i * 0.15), x, 460, 132, 46, () => {
      box(ctx, LINE, x, 460, 132, 46)
      dot(ctx, LEMON, x + 26, 483, 9)
      box(ctx, MIST, x + 46, 476, 64, 14)
    })
  }
}

/** Saldo, gráfica y una transacción que se confirma. */
function wallet(ctx: Ctx, t: number) {
  box(ctx, PAPER, 0, 0, SCREEN_WIDTH, SCREEN_HEIGHT, 0)
  pop(ctx, step(t, 0.25), 50, 50, 400, 236, () => {
    const paint = ctx.createLinearGradient(50, 50, 450, 286)
    paint.addColorStop(0, '#0b7a8a')
    paint.addColorStop(1, '#083f49')
    ctx.fillStyle = paint
    ctx.beginPath()
    ctx.roundRect(50, 50, 400, 236, 34)
    ctx.fill()
    box(ctx, '#7fc3ca', 86, 92, 120, 16)
    box(ctx, '#ffffff', 86, 130, 210, 40, 14)
    box(ctx, '#7fc3ca', 86, 230, 170, 16)
    gem(ctx, 386, 168, 62, LEMON)
  })
  for (let i = 0; i < 2; i++) {
    const x = 50 + i * 208
    pop(ctx, step(t, 0.6 + i * 0.15), x, 314, 192, 62, () => box(ctx, i ? MIST : LEMON, x, 314, 192, 62, 22))
    pop(ctx, step(t, 0.7 + i * 0.15), x + 56, 336, 80, 18, () => box(ctx, INK, x + 56, 336, 80, 18))
  }
  // Gráfica que se dibuja de izquierda a derecha.
  pop(ctx, step(t, 0.45), 482, 50, 428, 326, () => {
    box(ctx, '#e3efef', 482, 50, 428, 326, 34)
    const drawn = step(t, 0.9, 1.6)
    const height = (x: number) => 270 - x * 150 - Math.sin(x * 9) * 32 - Math.sin(x * 21) * 10
    ctx.save()
    ctx.beginPath()
    ctx.rect(510, 60, 372 * drawn, 310)
    ctx.clip()
    ctx.beginPath()
    for (let i = 0; i <= 60; i++) ctx.lineTo(510 + (i / 60) * 372, 40 + height(i / 60))
    ctx.strokeStyle = '#0b7a8a'
    ctx.lineWidth = 10
    ctx.lineJoin = 'round'
    ctx.stroke()
    ctx.lineTo(882, 346)
    ctx.lineTo(510, 346)
    ctx.fillStyle = 'rgba(95,212,201,0.35)'
    ctx.fill()
    ctx.restore()
    dot(ctx, LEMON, 510 + 372 * drawn, 40 + height(drawn), 15)
  })
  pop(ctx, step(t, 1.9), 50, 412, 860, 138, () => {
    box(ctx, INK, 50, 412, 860, 138, 34)
    box(ctx, LINE, 200, 472, 560, 18)
    const sent = step(t, 2.3, 1.1)
    box(ctx, TEAL, 200, 472, 560 * sent, 18)
    dot(ctx, PANEL, 134, 481, 40)
    gem(ctx, 134, 480, 25, TEAL)
    const done = step(t, 3.3, 0.3)
    dot(ctx, done > 0 ? '#22c55e' : PANEL, 826, 481, 40)
    if (done > 0) {
      ctx.beginPath()
      ctx.moveTo(808, 482)
      ctx.lineTo(821, 496)
      ctx.lineTo(846, 467)
      ctx.strokeStyle = '#ffffff'
      ctx.lineWidth = 10
      ctx.lineCap = 'round'
      ctx.stroke()
    }
  })
}

/** Los servicios suben a Dokploy, uno detrás de otro. */
function deploy(ctx: Ctx, t: number, logos: Logos) {
  box(ctx, INK, 0, 0, SCREEN_WIDTH, SCREEN_HEIGHT, 0)
  if (logos.dokploy) ctx.drawImage(logos.dokploy, 48, 34, 74, 74)
  ctx.fillStyle = '#ffffff'
  ctx.font = '700 54px "Bricolage Grotesque", system-ui, sans-serif'
  ctx.textBaseline = 'middle'
  ctx.fillText('Dokploy', logos.dokploy ? 144 : 48, 74)
  ;(['nginx', 'node', 'postgres', 'n8n'] as const).forEach((name, i) => {
    const y = 136 + i * 110
    pop(ctx, step(t, 0.3 + i * 0.18), 48, y, 864, 94, () => {
      box(ctx, PANEL, 48, y, 864, 94, 26)
      box(ctx, '#ffffff', 64, y + 13, 68, 68, 18)
      const logo = logos[name]
      if (logo) ctx.drawImage(logo, 75, y + 24, 46, 46)
      box(ctx, INK, 164, y + 38, 600, 18)
      const done = step(t, 0.9 + i * 0.55, 0.9)
      box(ctx, done === 1 ? TEAL : LEMON, 164, y + 38, 600 * done, 18)
      dot(ctx, done === 1 ? '#22c55e' : '#f59e0b', 846, y + 47, 17)
    })
  })
}

const SCENES = [web, chat, wallet, deploy]
export const SCENE_COUNT = SCENES.length

/** Descarga los logos y avisa con cada uno que llega. */
export function createScreens(onLoad: () => void) {
  const logos: Logos = {}
  for (const [name, { url, ink }] of Object.entries(LOGOS)) {
    loadLogo(url, ink)
      .then((image) => {
        logos[name as keyof Logos] = image
        onLoad()
      })
      .catch(() => {
        // Sin logo queda su hueco en blanco.
      })
  }
  return (ctx: Ctx, time: number) => {
    const index = Math.floor(time / SCENE_TIME) % SCENES.length
    const t = time % SCENE_TIME
    ctx.globalAlpha = 1
    SCENES[index](ctx, t, logos)
    // Fundido con la siguiente, para que no cambie de golpe.
    const out = clamp((t - SCENE_TIME + FADE) / FADE)
    if (out > 0) {
      ctx.globalAlpha = out
      SCENES[(index + 1) % SCENES.length](ctx, 0, logos)
      ctx.globalAlpha = 1
    }
  }
}

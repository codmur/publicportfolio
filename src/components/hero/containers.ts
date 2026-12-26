import {
  AmbientLight,
  BoxGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  Shape,
  SphereGeometry,
  SRGBColorSpace,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { AI_ICONS, DEVICON, loadLogo } from './logos'

/**
 * Contenedores Docker sobre un servidor de Dokploy. Primero caen uno a uno y
 * después se actualizan por turnos: los de arriba se cambian por otro que
 * baja; los de abajo, que llevan peso encima, se iluminan sin moverse. En los
 * dos casos su piloto pasa de ámbar a verde.
 *
 * Las medidas son fracciones del ancho de la foto.
 */
const WIDTH = 0.18
const HEIGHT = 0.092
const DEPTH = 0.1
const GAP = 0.006

const services = [
  { logo: `${DEVICON}/react/react-original.svg`, color: '#074a58', column: -1, row: 0 },
  { logo: `${DEVICON}/nodejs/nodejs-original.svg`, color: '#0b8070', column: 0, row: 0 },
  { logo: `${DEVICON}/postgresql/postgresql-original.svg`, color: '#1a55ad', column: 1, row: 0 },
  { logo: '/tech/nginx.svg', color: '#e6b400', column: -0.5, row: 1 },
  { logo: `${AI_ICONS}/n8n-color.svg`, color: '#d24a2c', column: 0.5, row: 1 },
]

const FIRST_DROP = 0.7
const DROP_STAGGER = 0.4
const DROP_TIME = 0.75
const ROLL_START = 5
/** Cada cuánto se actualiza un contenedor. */
const ROLL_EVERY = 2.4
const LEAVE_TIME = 0.6
const UPDATE_TIME = LEAVE_TIME + DROP_TIME

const READY = '#22c55e'
const DEPLOYING = '#f59e0b'

const clamp = (value: number) => Math.min(Math.max(value, 0), 1)
const easeIn = (t: number) => t * t
/** Caída con un rebote corto al posarse. */
const land = (t: number) => (t < 0.7 ? easeIn(t / 0.7) : 1 - 0.09 * Math.sin(((t - 0.7) / 0.3) * Math.PI))

function makeTexture(width: number, height: number) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 8
  return { ctx, texture }
}

/** Paredes de chapa grecada, con relieve de verdad. */
function corrugatedWalls() {
  const inset = 0.004
  const wave = 0.0035
  const x = WIDTH / 2 - inset
  const z = DEPTH / 2 - inset
  const shape = new Shape().moveTo(-x, -z)
  // Recorre un lado haciendo la greca hacia dentro.
  const side = (x0: number, z0: number, x1: number, z1: number, folds: number) => {
    const length = Math.hypot(x1 - x0, z1 - z0)
    const [dx, dz] = [(x1 - x0) / length, (z1 - z0) / length]
    const step = length / folds
    for (let i = 0; i < folds; i++) {
      for (const [along, deep] of [[0.3, 0], [0.45, 1], [0.8, 1], [0.95, 0]]) {
        const d = (i + along) * step
        shape.lineTo(x0 + dx * d - dz * deep * wave, z0 + dz * d + dx * deep * wave)
      }
    }
    shape.lineTo(x1, z1)
  }
  side(-x, -z, x, -z, 13)
  side(x, -z, x, z, 7)
  side(x, z, -x, z, 13)
  side(-x, z, -x, -z, 7)
  const height = HEIGHT - inset * 2
  return new ExtrudeGeometry(shape, { depth: height, bevelEnabled: false })
    .translate(0, 0, -height / 2)
    .rotateX(Math.PI / 2)
}

/** Vigas de las doce aristas, con los refuerzos de las esquinas algo salidos. */
function steelFrame() {
  const beam = 0.007
  const corner = 0.0125
  const [x, y, z] = [WIDTH / 2 - beam / 2, HEIGHT / 2 - beam / 2, DEPTH / 2 - beam / 2]
  const parts: BoxGeometry[] = []
  for (const a of [-1, 1]) {
    for (const b of [-1, 1]) {
      parts.push(
        new BoxGeometry(WIDTH, beam, beam).translate(0, a * y, b * z),
        new BoxGeometry(beam, HEIGHT, beam).translate(a * x, 0, b * z),
        new BoxGeometry(beam, beam, DEPTH).translate(a * x, b * y, 0),
      )
      for (const c of [-1, 1]) {
        parts.push(new BoxGeometry(corner, corner * 0.8, corner).translate(a * x, b * y, c * z))
      }
    }
  }
  const frame = mergeGeometries(parts)
  for (const part of parts) part.dispose()
  return frame
}

export function createContainers(onLoad: () => void) {
  const group = new Group()
  // Vista tres cuartos, para que se lea el volumen.
  group.rotation.set(0.3, -0.42, 0)

  const sun = new DirectionalLight('#ffffff', 2)
  sun.position.set(-0.6, 1, 1.2)
  group.add(new AmbientLight('#ffffff', 1.1), sun, sun.target)

  const disposables: { dispose: () => void }[] = []
  const track = <T extends { dispose: () => void }>(item: T) => {
    disposables.push(item)
    return item
  }

  // ── Servidor ──────────────────────────────────────────────────────────────
  const serverWidth = WIDTH * 3 + GAP * 8
  const serverDepth = DEPTH * 1.3
  const unitHeight = 0.07
  const unitStep = unitHeight + 0.006
  const chassis = track(new RoundedBoxGeometry(serverWidth, unitHeight, serverDepth, 3, 0.01))
  const metal = track(
    new MeshStandardMaterial({ color: '#0f3842', metalness: 0.4, roughness: 0.45 }),
  )
  const panel = track(new PlaneGeometry(serverWidth - 0.022, unitHeight - 0.014))
  const addUnit = (level: number) => {
    const { ctx, texture } = makeTexture(1280, 128)
    const unit = new Mesh(chassis, metal)
    unit.position.y = -level * unitStep
    const front = new Mesh(
      panel,
      track(new MeshBasicMaterial({ map: track(texture), transparent: true })),
    )
    front.position.z = serverDepth / 2 + 0.0006
    unit.add(front)
    group.add(unit)
    return { ctx, texture }
  }

  const top = addUnit(0)
  const drawTop = (logo?: HTMLImageElement) => {
    const { ctx, texture } = top
    if (!ctx) return
    ctx.fillStyle = '#06242b'
    ctx.beginPath()
    ctx.roundRect(0, 0, 1280, 128, 22)
    ctx.fill()
    if (logo) ctx.drawImage(logo, 34, 18, 92, 92)
    ctx.fillStyle = '#ffffff'
    ctx.font = '700 72px "Bricolage Grotesque", system-ui, sans-serif'
    ctx.textBaseline = 'middle'
    ctx.fillText('Dokploy', logo ? 148 : 40, 68)
    // Rejilla de ventilación.
    ctx.fillStyle = '#1c5561'
    for (let x = 500; x < 830; x += 30) {
      for (const y of [38, 64, 90]) {
        ctx.beginPath()
        ctx.arc(x + (y === 64 ? 15 : 0), y, 7, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    texture.needsUpdate = true
  }
  drawTop()

  // Segunda altura del armario: discos extraíbles.
  const drives = addUnit(1)
  if (drives.ctx) {
    const { ctx } = drives
    for (let i = 0; i < 8; i++) {
      const x = i * 161
      ctx.fillStyle = '#06242b'
      ctx.beginPath()
      ctx.roundRect(x, 0, 150, 128, 18)
      ctx.fill()
      ctx.fillStyle = '#1c5561'
      ctx.beginPath()
      ctx.roundRect(x + 20, 26, 110, 16, 8)
      ctx.roundRect(x + 20, 56, 110, 16, 8)
      ctx.fill()
      ctx.fillStyle = i % 3 === 1 ? '#f3d92b' : '#5fd4c9'
      ctx.beginPath()
      ctx.arc(x + 30, 98, 9, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  // Sombra que lo apoya en el suelo.
  const shade = makeTexture(256, 128)
  if (shade.ctx) {
    const { ctx } = shade
    ctx.setTransform(1, 0, 0, 0.5, 0, 0)
    const fade = ctx.createRadialGradient(128, 128, 30, 128, 128, 128)
    fade.addColorStop(0, 'rgba(2,20,25,0.55)')
    fade.addColorStop(1, 'rgba(2,20,25,0)')
    ctx.fillStyle = fade
    ctx.fillRect(0, 0, 256, 256)
  }
  const shadow = new Mesh(
    track(new PlaneGeometry(serverWidth * 1.35, serverDepth * 2.6)),
    track(
      new MeshBasicMaterial({ map: track(shade.texture), transparent: true, depthWrite: false }),
    ),
  )
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = -unitStep - unitHeight / 2 - 0.002
  group.add(shadow)

  // ── Contenedores ──────────────────────────────────────────────────────────
  const walls = track(corrugatedWalls())
  const frame = track(steelFrame())
  const label = track(new PlaneGeometry(0.07, 0.07))
  const bulb = track(new SphereGeometry(0.0085, 16, 12))
  let disposed = false

  const load = (url: string, ink: string, use: (logo: HTMLImageElement) => void) => {
    loadLogo(url, ink)
      .then((logo) => {
        if (disposed) return
        use(logo)
        onLoad()
      })
      .catch(() => {
        // Sin logo, la pieza se queda lisa.
      })
  }
  load('/tech/dokploy.svg', '#ffffff', drawTop)

  const containers = services.map((service, i) => {
    const paint = track(
      new MeshStandardMaterial({
        color: service.color,
        metalness: 0.15,
        roughness: 0.5,
        emissive: service.color,
        emissiveIntensity: 0,
      }),
    )
    const steel = track(
      new MeshStandardMaterial({
        color: new Color(service.color).multiplyScalar(0.72),
        metalness: 0.2,
        roughness: 0.45,
      }),
    )
    const body = new Group()
    body.add(new Mesh(walls, paint), new Mesh(frame, steel))

    load(service.logo, '#111111', (logo) => {
      const { ctx, texture } = makeTexture(192, 192)
      if (!ctx) return
      ctx.fillStyle = '#ffffff'
      ctx.beginPath()
      ctx.roundRect(4, 4, 184, 184, 40)
      ctx.fill()
      ctx.drawImage(logo, 26, 26, 140, 140)
      const sticker = new Mesh(
        label,
        track(new MeshBasicMaterial({ map: track(texture), transparent: true })),
      )
      sticker.position.z = DEPTH / 2 + 0.001
      body.add(sticker)
    })

    const home = {
      x: service.column * (WIDTH + GAP),
      y: unitHeight / 2 + HEIGHT / 2 + service.row * (HEIGHT + 0.001),
    }
    group.add(body)

    const light = track(new MeshBasicMaterial({ color: READY }))
    const lamp = new Mesh(bulb, light)
    lamp.position.set(
      serverWidth / 2 - 0.034 - (services.length - 1 - i) * 0.03,
      0,
      serverDepth / 2 + 0.002,
    )
    group.add(lamp)

    return { body, home, light, paint, row: service.row }
  })

  return {
    group,
    /** Coloca cada pieza según el tiempo; `null` las deja todas en su sitio. */
    update(time: number | null) {
      containers.forEach(({ body, home, light, paint, row }, i) => {
        // 0 = arriba, 1 = posado.
        let drop = 1
        // 0 = en su sitio, 1 = retirado.
        let leave = 0
        // Brillo de los que se actualizan sin moverse.
        let glow = 0
        if (time !== null) {
          const turn = time - ROLL_START - i * ROLL_EVERY
          const local = turn % (ROLL_EVERY * containers.length)
          if (turn < 0) {
            drop = clamp((time - FIRST_DROP - i * DROP_STAGGER) / DROP_TIME)
          } else if (row === 0) {
            glow = Math.sin(clamp(local / UPDATE_TIME) * Math.PI)
          } else if (local < LEAVE_TIME) {
            leave = easeIn(local / LEAVE_TIME)
          } else {
            drop = clamp((local - LEAVE_TIME) / DROP_TIME)
          }
        }
        const away = drop < 1 ? 1 - land(drop) : leave
        body.position.set(home.x, home.y + away * 0.17, 0)
        // Crecen y encogen en vez de volverse translúcidos.
        const size = drop < 1 ? clamp(drop * 2.5) : 1 - leave
        body.visible = size > 0.01
        body.scale.setScalar(Math.max(size, 0.01))
        paint.emissiveIntensity = glow * 1.1
        light.color.set(drop < 1 || leave > 0 || glow > 0.01 ? DEPLOYING : READY)
      })
    },
    dispose() {
      disposed = true
      for (const item of disposables) item.dispose()
    },
  }
}

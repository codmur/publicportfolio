import {
  AmbientLight,
  BoxGeometry,
  CanvasTexture,
  DirectionalLight,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  SphereGeometry,
  SRGBColorSpace,
} from 'three'
import { AI_ICONS, DEVICON, loadLogo } from './logos'

/**
 * Contenedores Docker sobre un servidor de Dokploy. Primero caen uno a uno y
 * después se renuevan por turnos, como un despliegue sin parada: el viejo sale,
 * entra el nuevo y su piloto pasa de ámbar a verde.
 *
 * Las medidas son fracciones del ancho de la foto.
 */
const WIDTH = 0.17
const HEIGHT = 0.088
const DEPTH = 0.1
const GAP = 0.008

const services = [
  { logo: `${DEVICON}/react/react-original.svg`, color: '#1d63ed', column: -1, row: 0 },
  { logo: `${DEVICON}/nodejs/nodejs-original.svg`, color: '#0b7fab', column: 0, row: 0 },
  { logo: `${DEVICON}/postgresql/postgresql-original.svg`, color: '#4457c9', column: 1, row: 0 },
  { logo: `${DEVICON}/nginx/nginx-original.svg`, color: '#0f9488', column: -0.5, row: 1 },
  { logo: `${AI_ICONS}/n8n-color.svg`, color: '#2f7df6', column: 0.5, row: 1 },
]

const FIRST_DROP = 0.7
const DROP_STAGGER = 0.4
const DROP_TIME = 0.75
const ROLL_START = 5
/** Cada cuánto se renueva un contenedor. */
const ROLL_EVERY = 2.4
const LEAVE_TIME = 0.6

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
  texture.anisotropy = 4
  return { ctx, texture }
}

/** Chapa ondulada: franjas claras y oscuras sobre el color del contenedor. */
function drawSheet(ctx: CanvasRenderingContext2D, color: string) {
  const { width, height } = ctx.canvas
  ctx.fillStyle = color
  ctx.fillRect(0, 0, width, height)
  for (let x = 10; x < width - 10; x += 20) {
    ctx.fillStyle = 'rgba(0,0,0,0.24)'
    ctx.fillRect(x, 14, 8, height - 28)
    ctx.fillStyle = 'rgba(255,255,255,0.16)'
    ctx.fillRect(x + 8, 14, 3, height - 28)
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.28)'
  ctx.lineWidth = 6
  ctx.strokeRect(3, 3, width - 6, height - 6)
}

export function createContainers(onLoad: () => void) {
  const group = new Group()
  // Vista tres cuartos, para que se lea el volumen.
  group.rotation.set(0.3, -0.42, 0)

  const sun = new DirectionalLight('#ffffff', 2.4)
  sun.position.set(-0.6, 1, 1.2)
  group.add(new AmbientLight('#ffffff', 1.5), sun, sun.target)

  const disposables: { dispose: () => void }[] = []
  const track = <T extends { dispose: () => void }>(item: T) => {
    disposables.push(item)
    return item
  }

  // ── Servidor ──────────────────────────────────────────────────────────────
  const serverWidth = WIDTH * 3 + GAP * 6
  const serverHeight = 0.075
  const front = makeTexture(1024, 136)
  const drawFront = (logo?: HTMLImageElement) => {
    const { ctx, texture } = front
    if (!ctx) return
    ctx.fillStyle = '#1c242b'
    ctx.fillRect(0, 0, 1024, 136)
    ctx.strokeStyle = '#3d4c57'
    ctx.lineWidth = 6
    ctx.strokeRect(3, 3, 1018, 130)
    if (logo) ctx.drawImage(logo, 36, 24, 88, 88)
    ctx.fillStyle = '#ffffff'
    ctx.font = '600 62px system-ui, sans-serif'
    ctx.textBaseline = 'middle'
    ctx.fillText('Dokploy', logo ? 148 : 40, 71)
    texture.needsUpdate = true
  }
  drawFront()
  const metal = track(new MeshLambertMaterial({ color: '#2b363f' }))
  const frontMaterial = track(new MeshLambertMaterial({ map: track(front.texture) }))
  const server = new Mesh(
    track(new BoxGeometry(serverWidth, serverHeight, DEPTH * 1.35)),
    [metal, metal, metal, metal, frontMaterial, metal],
  )
  group.add(server)

  // ── Contenedores ──────────────────────────────────────────────────────────
  const box = track(new BoxGeometry(WIDTH, HEIGHT, DEPTH))
  const bulb = track(new SphereGeometry(0.0085, 12, 8))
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
  load('/tech/dokploy.svg', '#ffffff', drawFront)

  const containers = services.map((service, i) => {
    const face = makeTexture(256, 132)
    const side = makeTexture(150, 132)
    if (face.ctx) drawSheet(face.ctx, service.color)
    if (side.ctx) drawSheet(side.ctx, service.color)
    load(service.logo, '#111111', (logo) => {
      const { ctx, texture } = face
      if (!ctx) return
      ctx.fillStyle = '#ffffff'
      ctx.beginPath()
      ctx.roundRect(82, 20, 92, 92, 18)
      ctx.fill()
      ctx.drawImage(logo, 96, 34, 64, 64)
      texture.needsUpdate = true
    })

    const faceMaterial = track(
      new MeshLambertMaterial({ map: track(face.texture), transparent: true }),
    )
    const sideMaterial = track(
      new MeshLambertMaterial({ map: track(side.texture), transparent: true }),
    )
    const mesh = new Mesh(box, [
      sideMaterial,
      sideMaterial,
      sideMaterial,
      sideMaterial,
      faceMaterial,
      faceMaterial,
    ])
    const home = {
      x: service.column * (WIDTH + GAP),
      y: serverHeight / 2 + HEIGHT / 2 + service.row * (HEIGHT + 0.003),
    }
    group.add(mesh)

    const light = track(new MeshBasicMaterial({ color: READY }))
    const lamp = new Mesh(bulb, light)
    lamp.position.set(serverWidth / 2 - 0.03 - (services.length - 1 - i) * 0.032, 0, DEPTH * 0.69)
    group.add(lamp)

    return { mesh, home, light, row: service.row, materials: [faceMaterial, sideMaterial] }
  })

  return {
    group,
    /** Coloca cada pieza según el tiempo; `null` las deja todas en su sitio. */
    update(time: number | null) {
      containers.forEach(({ mesh, home, light, row, materials }, i) => {
        // 0 = arriba y transparente, 1 = posado.
        let drop = 1
        // 0 = en su sitio, 1 = retirado.
        let leave = 0
        if (time !== null) {
          const cycle = ROLL_EVERY * containers.length
          const turn = time - ROLL_START - i * ROLL_EVERY
          const local = turn % cycle
          if (turn >= 0 && local < LEAVE_TIME) {
            leave = easeIn(clamp(local / LEAVE_TIME))
          } else {
            const start = turn >= 0 ? LEAVE_TIME : FIRST_DROP + i * DROP_STAGGER
            drop = clamp(((turn >= 0 ? local : time) - start) / DROP_TIME)
          }
        }
        // Los de abajo entran y salen por delante, porque llevan otros encima.
        const away = drop < 1 ? 1 - land(drop) : leave
        const firstDrop = time !== null && time < ROLL_START
        const slides = row === 0 && !firstDrop
        mesh.position.set(home.x, home.y + (slides ? 0 : away * 0.22), slides ? away * 0.24 : 0)
        const opacity = drop < 1 ? clamp(drop * 3) : 1 - leave
        mesh.visible = opacity > 0.01
        for (const material of materials) material.opacity = opacity
        light.color.set(drop < 1 || leave > 0 ? DEPLOYING : READY)
      })
    },
    dispose() {
      disposed = true
      for (const item of disposables) item.dispose()
    },
  }
}

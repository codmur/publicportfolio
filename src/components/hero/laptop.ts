import {
  AmbientLight,
  BoxGeometry,
  CanvasTexture,
  CylinderGeometry,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  Shape,
  SRGBColorSpace,
  type BufferGeometry,
  type Material,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import {
  createScreens,
  SCENE_COUNT,
  SCENE_TIME,
  SCREEN_HEIGHT,
  SCREEN_WIDTH,
} from './screens'

/**
 * Portátil que se abre y enseña lo que hago: una web, un chat con IA, una
 * wallet y un despliegue. De cada pantalla sale una pieza en 3D.
 *
 * Las medidas son fracciones del ancho de la foto.
 */
const LID_WIDTH = 0.52
const LID_HEIGHT = 0.33
const BASE_DEPTH = 0.31
const BASE_HEIGHT = 0.02
const LID_THICK = 0.012

const OPEN_START = 0.5
const OPEN_TIME = 1.1
/** Cuándo se enciende la pantalla. */
const SCREEN_ON = 1.3
/** Fotogramas por segundo de la pantalla: más no se aprecian y cuestan. */
const SCREEN_FPS = 24
/** Momento fijo para quien pide menos movimiento: la web ya montada. */
const STILL_TIME = 4

const KEY_COLUMNS = 13
const KEY_ROWS = 5

// Contenedor de la pantalla de despliegue.
const WIDTH = 0.18
const HEIGHT = 0.092
const DEPTH = 0.1

const clamp = (value: number) => Math.min(Math.max(value, 0), 1)
const easeOut = (t: number) => 1 - (1 - t) ** 3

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

/** Bocadillo de chat con volumen. */
function speechBubble() {
  const shape = new Shape()
  const [w, h, r] = [0.075, 0.05, 0.026]
  shape.moveTo(-w + r, -h)
  shape.lineTo(-w * 0.55, -h - 0.034)
  shape.lineTo(-w * 0.1, -h)
  shape.lineTo(w - r, -h)
  shape.quadraticCurveTo(w, -h, w, -h + r)
  shape.lineTo(w, h - r)
  shape.quadraticCurveTo(w, h, w - r, h)
  shape.lineTo(-w + r, h)
  shape.quadraticCurveTo(-w, h, -w, h - r)
  shape.lineTo(-w, -h + r)
  shape.quadraticCurveTo(-w, -h, -w + r, -h)
  return new ExtrudeGeometry(shape, {
    depth: 0.022,
    bevelSize: 0.004,
    bevelThickness: 0.004,
    bevelSegments: 3,
  }).translate(0, 0, -0.011)
}

/** Símbolo `</>` con volumen. */
function codeTag() {
  const bar = (length: number, angle: number, x: number, y: number) =>
    new BoxGeometry(length, 0.018, 0.026).rotateZ(angle).translate(x, y, 0)
  const parts = [
    bar(0.066, 0.75, -0.075, 0.0215),
    bar(0.066, -0.75, -0.075, -0.0215),
    bar(0.066, -0.75, 0.075, 0.0215),
    bar(0.066, 0.75, 0.075, -0.0215),
    bar(0.12, 1.25, 0, 0),
  ]
  const tag = mergeGeometries(parts)
  for (const part of parts) part.dispose()
  return tag
}

export function createLaptop(onLoad: () => void) {
  const group = new Group()
  group.rotation.set(0.36, -0.36, 0)

  const sun = new DirectionalLight('#ffffff', 2)
  sun.position.set(-0.6, 1, 1.2)
  group.add(new AmbientLight('#ffffff', 1.1), sun, sun.target)

  const disposables: { dispose: () => void }[] = []
  const track = <T extends { dispose: () => void }>(item: T) => {
    disposables.push(item)
    return item
  }
  const standard = (color: string, metalness = 0.3, roughness = 0.4) =>
    track(new MeshStandardMaterial({ color, metalness, roughness }))
  const mesh = (geometry: BufferGeometry, material: Material) =>
    new Mesh(track(geometry), material)

  // ── Base y teclado ────────────────────────────────────────────────────────
  const aluminium = standard('#9fb0b4', 0.55, 0.35)
  const dark = standard('#04191f', 0.2, 0.55)
  group.add(mesh(new RoundedBoxGeometry(LID_WIDTH, BASE_HEIGHT, BASE_DEPTH, 3, 0.009), aluminium))

  const deck = mesh(new BoxGeometry(LID_WIDTH - 0.06, 0.001, 0.17), dark)
  deck.position.set(0, BASE_HEIGHT / 2, -0.05)
  const pad = mesh(new BoxGeometry(0.17, 0.001, 0.09), standard('#87999e', 0.5, 0.3))
  pad.position.set(0, BASE_HEIGHT / 2, 0.095)
  group.add(deck, pad)

  const pitch = (LID_WIDTH - 0.07) / KEY_COLUMNS
  const keys = new InstancedMesh(
    track(new BoxGeometry(pitch * 0.82, 0.007, 0.026)),
    standard('#24505b', 0.1, 0.6),
    KEY_COLUMNS * KEY_ROWS,
  )
  track(keys)
  keys.frustumCulled = false
  const place = new Matrix4()
  const setKeys = (typing: number, clock: number) => {
    for (let i = 0; i < keys.count; i++) {
      const column = i % KEY_COLUMNS
      const row = Math.floor(i / KEY_COLUMNS)
      // Cada tecla baja cuando le toca; el orden parece al azar.
      const beat = Math.sin(clock * 11 + i * 78.233)
      const down = beat > 0.9 ? typing * 0.005 : 0
      place.makeTranslation(
        (column - (KEY_COLUMNS - 1) / 2) * pitch,
        BASE_HEIGHT / 2 + 0.004 - down,
        -0.114 + row * 0.032,
      )
      keys.setMatrixAt(i, place)
    }
    keys.instanceMatrix.needsUpdate = true
  }
  group.add(keys)

  // ── Pantalla ──────────────────────────────────────────────────────────────
  const lid = new Group()
  lid.position.set(0, BASE_HEIGHT / 2, -BASE_DEPTH / 2 + 0.008)
  const shell = mesh(new RoundedBoxGeometry(LID_WIDTH, LID_HEIGHT, LID_THICK, 3, 0.006), aluminium)
  shell.position.y = LID_HEIGHT / 2
  const bezel = mesh(new PlaneGeometry(LID_WIDTH - 0.012, LID_HEIGHT - 0.012), dark)
  bezel.position.set(0, LID_HEIGHT / 2, LID_THICK / 2 + 0.0006)

  const canvas = document.createElement('canvas')
  canvas.width = SCREEN_WIDTH
  canvas.height = SCREEN_HEIGHT
  const ctx = canvas.getContext('2d')
  const texture = track(new CanvasTexture(canvas))
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 8
  const glass = track(new MeshBasicMaterial({ map: texture, color: '#000000' }))
  const display = mesh(new PlaneGeometry(LID_WIDTH - 0.036, LID_HEIGHT - 0.036), glass)
  display.position.set(0, LID_HEIGHT / 2, LID_THICK / 2 + 0.0014)
  lid.add(shell, bezel, display)
  group.add(lid)

  // Sombra que lo apoya en el suelo.
  const shade = document.createElement('canvas')
  shade.width = shade.height = 128
  const shadeCtx = shade.getContext('2d')
  if (shadeCtx) {
    const fade = shadeCtx.createRadialGradient(64, 64, 20, 64, 64, 64)
    fade.addColorStop(0, 'rgba(2,20,25,0.5)')
    fade.addColorStop(1, 'rgba(2,20,25,0)')
    shadeCtx.fillStyle = fade
    shadeCtx.fillRect(0, 0, 128, 128)
  }
  const shadow = mesh(
    new PlaneGeometry(LID_WIDTH * 1.35, BASE_DEPTH * 1.7),
    track(
      new MeshBasicMaterial({
        map: track(new CanvasTexture(shade)),
        transparent: true,
        depthWrite: false,
      }),
    ),
  )
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = -BASE_HEIGHT / 2 - 0.003
  group.add(shadow)

  // ── Piezas que salen de cada pantalla ─────────────────────────────────────
  const tag = mesh(codeTag().scale(0.85, 0.85, 0.85), standard('#e6b400'))

  const bubble = new Group()
  bubble.add(mesh(speechBubble(), standard('#19a99a')))
  for (let i = -1; i <= 1; i++) {
    const point = mesh(new CylinderGeometry(0.0095, 0.0095, 0.006, 20), standard('#ffffff', 0, 0.5))
    point.rotation.x = Math.PI / 2
    point.position.set(i * 0.034, 0, 0.017)
    bubble.add(point)
  }

  const coin = new Group()
  const gold = standard('#e6b400', 0.45, 0.3)
  const disc = mesh(new CylinderGeometry(0.066, 0.066, 0.016, 48), gold)
  disc.rotation.x = Math.PI / 2
  coin.add(disc)
  const mark = new Shape().moveTo(0, 0.043).lineTo(0.026, 0).lineTo(0, -0.043).lineTo(-0.026, 0)
  coin.add(
    mesh(
      new ExtrudeGeometry(mark, { depth: 0.022, bevelEnabled: false }).translate(0, 0, -0.011),
      standard('#083f49', 0.2, 0.4),
    ),
  )

  const container = new Group()
  container.add(
    mesh(corrugatedWalls(), standard('#1a63c4', 0.15, 0.5)),
    mesh(steelFrame(), standard('#12458c', 0.2, 0.45)),
  )

  const pieces = [tag, bubble, coin, container]
  for (const piece of pieces) {
    piece.visible = false
    group.add(piece)
  }

  // ── Animación ─────────────────────────────────────────────────────────────
  let disposed = false
  let drawn = -1
  const paint = createScreens(() => {
    if (disposed) return
    drawn = -1
    onLoad()
  })

  return {
    group,
    /** Coloca todo según el tiempo; `null` lo deja abierto y quieto. */
    update(time: number | null) {
      const opened = time === null ? 1 : easeOut(clamp((time - OPEN_START) / OPEN_TIME))
      // De tapado sobre el teclado a algo echado hacia atrás.
      lid.rotation.x = (1 - opened) * (Math.PI / 2) - opened * 0.2

      const show = time === null ? STILL_TIME : Math.max(0, time - SCREEN_ON)
      const lit = time === null ? 1 : clamp((time - SCREEN_ON) / 0.4)
      glass.color.setScalar(lit)
      const frame = Math.floor(show * SCREEN_FPS)
      if (ctx && frame !== drawn) {
        drawn = frame
        paint(ctx, show)
        texture.needsUpdate = true
      }

      const local = show % SCENE_TIME
      const scene = Math.floor(show / SCENE_TIME) % SCENE_COUNT
      const typing = time !== null && lit === 1 && local < 2.2 && scene < 2 ? 1 : 0
      setKeys(typing, show)

      pieces.forEach((piece, i) => {
        // Sale de la pantalla, flota y vuelve a entrar.
        const enter = easeOut(clamp((local - 1.1) / 0.7))
        const exit = clamp((local - SCENE_TIME + 0.55) / 0.45)
        const out = i === scene && lit === 1 ? enter * (1 - exit * exit) : 0
        piece.visible = out > 0.01
        piece.scale.setScalar(Math.max(out, 0.01) * (piece === container ? 0.72 : 1))
        piece.position.set(
          0.13 + out * 0.2,
          0.17 + out * 0.03 + Math.sin(show * 2) * 0.008,
          -0.12 + out * 0.2,
        )
        // La moneda da vueltas; el resto sólo se mece.
        const turn = i === 2 ? show * 2.2 : Math.sin(show * 1.3) * 0.25
        piece.rotation.set(0, turn + (1 - enter) * 2.5, 0)
      })
    },
    dispose() {
      disposed = true
      for (const item of disposables) item.dispose()
    },
  }
}

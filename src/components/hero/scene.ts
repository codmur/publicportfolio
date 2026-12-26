import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  Group,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Points,
  PointsMaterial,
  Scene,
  TextureLoader,
  Vector2,
  WebGLRenderer,
} from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { createContainers } from './containers'
import { createFigures } from './figures'

/** Altura del servidor con los contenedores: a los pies de la foto. */
const CONTAINERS_Y = -0.56
const DUST = 90
const FOV = 32

export interface HeroScene {
  setPaused: (paused: boolean) => void
  dispose: () => void
}

interface Options {
  canvas: HTMLCanvasElement
  /** Foto recortada: tapa lo que pasa por detrás. */
  photo: HTMLImageElement
  /** Dibuja una imagen fija, para quien pide menos movimiento. */
  still: boolean
}

const isDark = () => document.documentElement.classList.contains('dark')

/** Lanza un error si el navegador no puede crear un contexto WebGL. */
export function createHeroScene({ canvas, photo, still }: Options): HeroScene {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

  const scene = new Scene()
  // Reflejos para el metal de las figuras.
  const pmrem = new PMREMGenerator(renderer)
  const room = new RoomEnvironment()
  const environment = pmrem.fromScene(room, 0.03)
  scene.environment = environment.texture
  scene.environmentIntensity = 0.3
  room.dispose()
  pmrem.dispose()

  const camera = new PerspectiveCamera(FOV, 1, 1, 10_000)
  // Figuras y contenedores giran con el ratón; la silueta no, para seguir
  // alineada con la foto.
  const world = new Group()
  scene.add(world)

  let disposed = false
  let paused = false
  let visible = true

  // ── Silueta ───────────────────────────────────────────────────────────────
  // Copia invisible de la foto que sólo escribe profundidad: así lo que pasa
  // por detrás queda tapado por la persona y no por un rectángulo.
  const silhouetteMaterial = new MeshBasicMaterial({ alphaTest: 0.5, colorWrite: false })
  const silhouette = new Mesh(new PlaneGeometry(1, 1), silhouetteMaterial)
  silhouette.renderOrder = -1
  silhouette.visible = false
  scene.add(silhouette)
  const photoTexture = new TextureLoader().load(photo.currentSrc || photo.src, () => {
    silhouetteMaterial.map = photoTexture
    silhouetteMaterial.needsUpdate = true
    silhouette.visible = true
    draw()
  })

  const figures = createFigures()
  const containers = createContainers(() => draw())
  world.add(figures.group, containers.group)

  // ── Polvo ─────────────────────────────────────────────────────────────────
  const dustMaterial = new PointsMaterial({ transparent: true, depthWrite: false })
  const dust = new Points(
    new BufferGeometry().setAttribute(
      'position',
      new Float32BufferAttribute(
        Array.from({ length: DUST }, () => [
          (Math.random() - 0.5) * 1.7,
          (Math.random() - 0.5) * 1.4,
          -Math.random() * 0.9 - 0.05,
        ]).flat(),
        3,
      ),
    ),
    dustMaterial,
  )
  world.add(dust)

  // ── Tema y tamaño ─────────────────────────────────────────────────────────
  const applyTheme = () => {
    const dark = isDark()
    dustMaterial.color = new Color(dark ? '#a8efe6' : '#3d8f9c')
    dustMaterial.opacity = dark ? 0.55 : 0.4
    figures.setTheme(dark)
    draw()
  }

  const resize = () => {
    const box = canvas.getBoundingClientRect()
    const target = photo.getBoundingClientRect()
    if (!box.width || !target.width) return
    // 1 unidad = 1 píxel en z = 0, para que la silueta cuadre con la foto.
    const distance = box.height / 2 / Math.tan((FOV * Math.PI) / 360)
    renderer.setSize(box.width, box.height, false)
    camera.aspect = box.width / box.height
    camera.position.z = distance
    // Planos ajustados a la escena: con más margen se pierde precisión.
    camera.near = distance * 0.4
    camera.far = distance * 2
    camera.updateProjectionMatrix()

    const width = target.width
    const x = target.left + width / 2 - (box.left + box.width / 2)
    const y = box.top + box.height / 2 - (target.top + target.height / 2)
    silhouette.position.set(x, y, 0)
    silhouette.scale.set(width, target.height, 1)
    world.position.set(x, y, 0)
    world.scale.setScalar(width)
    containers.group.position.set(0, CONTAINERS_Y, 0.3)
    dustMaterial.size = width * 0.006
    draw()
  }

  // ── Animación ─────────────────────────────────────────────────────────────
  const pointer = { x: 0, y: 0 }
  let time = 0
  let last = 0

  function draw(delta = 0) {
    if (disposed) return
    const clock = still ? null : time
    figures.update(clock, delta)
    containers.update(clock)
    dust.rotation.y = Math.sin(time * 0.1) * 0.12
    renderer.render(scene, camera)
  }

  const tick = (now: number) => {
    // El tope evita un salto al volver de otra pestaña.
    const delta = Math.min((now - last) / 1000, 0.05)
    last = now
    time += delta
    const ease = 1 - Math.exp(-delta * 5)
    world.rotation.y += (pointer.x * 0.24 - world.rotation.y) * ease
    world.rotation.x += (pointer.y * 0.12 - world.rotation.x) * ease
    draw(delta)
  }

  const isRunning = () => !still && visible && !paused && !disposed
  const updateLoop = () => {
    renderer.setAnimationLoop(isRunning() ? tick : null)
  }

  // Se escucha en la ventana porque el lienzo no recibe el puntero: así no
  // tapa los enlaces ni el desplazamiento.
  const point = new Vector2()
  const onPointer = (event: PointerEvent) => {
    if (!isRunning()) return
    if (event.pointerType === 'mouse') {
      pointer.x = event.clientX / window.innerWidth - 0.5
      pointer.y = event.clientY / window.innerHeight - 0.5
    }
    const box = canvas.getBoundingClientRect()
    point.set(
      ((event.clientX - box.left) / box.width) * 2 - 1,
      1 - ((event.clientY - box.top) / box.height) * 2,
    )
    if (Math.abs(point.x) < 1 && Math.abs(point.y) < 1) figures.touch(point, camera)
  }

  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(canvas)
  resizeObserver.observe(photo)
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    updateLoop()
  })
  visibilityObserver.observe(canvas)
  const themeObserver = new MutationObserver(applyTheme)
  themeObserver.observe(document.documentElement, { attributeFilter: ['class'] })
  window.addEventListener('pointermove', onPointer, { passive: true })
  window.addEventListener('pointerdown', onPointer, { passive: true })

  resize()
  applyTheme()
  updateLoop()

  return {
    setPaused(next) {
      paused = next
      updateLoop()
    },
    dispose() {
      disposed = true
      updateLoop()
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      themeObserver.disconnect()
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('pointerdown', onPointer)
      figures.dispose()
      containers.dispose()
      photoTexture.dispose()
      environment.dispose()
      silhouette.geometry.dispose()
      silhouetteMaterial.dispose()
      dust.geometry.dispose()
      dustMaterial.dispose()
      renderer.dispose()
    },
  }
}

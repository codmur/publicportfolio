import {
  CanvasTexture,
  Color,
  EllipseCurve,
  BufferGeometry,
  Float32BufferAttribute,
  Group,
  LineBasicMaterial,
  LineLoop,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  PointsMaterial,
  Scene,
  Sprite,
  SpriteMaterial,
  SRGBColorSpace,
  TextureLoader,
  WebGLRenderer,
} from 'three'
import { createContainers } from './containers'
import { AI_ICONS, DEVICON, loadLogo } from './logos'

/**
 * Órbitas alrededor de la foto. Las medidas son fracciones del ancho de la
 * foto; `height` es la altura del centro (0 = mitad de la foto).
 */
const orbits = [
  {
    radius: 0.47,
    height: -0.13,
    tilt: 0.3,
    roll: -0.12,
    speed: 0.22,
    logos: [
      `${AI_ICONS}/claude-color.svg`,
      `${DEVICON}/react/react-original.svg`,
      '/tech/ethereum.svg',
      `${DEVICON}/nodejs/nodejs-original.svg`,
    ],
  },
  {
    radius: 0.58,
    height: 0.02,
    tilt: 0.42,
    roll: 0.2,
    speed: -0.15,
    logos: [
      `${AI_ICONS}/openai.svg`,
      `${DEVICON}/typescript/typescript-original.svg`,
      `${DEVICON}/docker/docker-original.svg`,
      `${DEVICON}/postgresql/postgresql-original.svg`,
    ],
  },
]

/** Altura del servidor con los contenedores: a los pies de la foto. */
const CONTAINERS_Y = -0.56
const PULSES_PER_ORBIT = 3
const DUST = 90
const FOV = 32
const CARD_PX = 192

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

function drawCard(canvas: HTMLCanvasElement, logo: HTMLImageElement, dark: boolean) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.clearRect(0, 0, CARD_PX, CARD_PX)
  ctx.beginPath()
  ctx.roundRect(6, 6, CARD_PX - 12, CARD_PX - 12, 48)
  ctx.fillStyle = dark ? '#14191d' : '#ffffff'
  ctx.fill()
  ctx.lineWidth = 4
  ctx.strokeStyle = dark ? '#33434d' : '#d5dee4'
  ctx.stroke()
  const size = CARD_PX * 0.54
  ctx.drawImage(logo, (CARD_PX - size) / 2, (CARD_PX - size) / 2, size, size)
}

/** Lanza un error si el navegador no puede crear un contexto WebGL. */
export function createHeroScene({ canvas, photo, still }: Options): HeroScene {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

  const scene = new Scene()
  const camera = new PerspectiveCamera(FOV, 1, 1, 10_000)
  // Lo que orbita gira con el ratón; la silueta no, para seguir alineada.
  const world = new Group()
  scene.add(world)

  let disposed = false
  let paused = false
  let visible = true
  let photoWidth = 1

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

  // ── Órbitas ───────────────────────────────────────────────────────────────
  const lineMaterial = new LineBasicMaterial({ transparent: true })
  const pulseMaterial = new PointsMaterial({ transparent: true, depthWrite: false })
  const cards: { sprite: Sprite; material: SpriteMaterial; phase: number; speed: number }[] = []
  const pulses: { points: Points; speed: number }[] = []
  const redraws: (() => void)[] = []

  const rings = orbits.map((orbit) => {
    const ring = new Group()
    ring.rotation.set(orbit.tilt, 0, orbit.roll)
    world.add(ring)

    const circle = new EllipseCurve(0, 0, 1, 1).getPoints(160)
    const geometry = new BufferGeometry().setAttribute(
      'position',
      new Float32BufferAttribute(circle.flatMap((p) => [p.x, 0, p.y]), 3),
    )
    ring.add(new LineLoop(geometry, lineMaterial))

    const points = new Points(new BufferGeometry(), pulseMaterial)
    points.geometry.setAttribute(
      'position',
      new Float32BufferAttribute(
        Array.from({ length: PULSES_PER_ORBIT }, (_, i) => {
          const angle = (i / PULSES_PER_ORBIT) * Math.PI * 2
          return [Math.cos(angle), 0, Math.sin(angle)]
        }).flat(),
        3,
      ),
    )
    ring.add(points)
    pulses.push({ points, speed: orbit.speed * 3 })

    orbit.logos.forEach((url, i) => {
      const cardCanvas = document.createElement('canvas')
      cardCanvas.width = CARD_PX
      cardCanvas.height = CARD_PX
      const map = new CanvasTexture(cardCanvas)
      map.colorSpace = SRGBColorSpace
      const material = new SpriteMaterial({ map, transparent: true, depthWrite: false })
      const sprite = new Sprite(material)
      sprite.visible = false
      ring.add(sprite)
      cards.push({
        sprite,
        material,
        phase: (i / orbit.logos.length) * Math.PI * 2 + orbit.radius * 4,
        speed: orbit.speed,
      })

      const redraw = async () => {
        const dark = isDark()
        try {
          const logo = await loadLogo(url, dark ? '#ffffff' : '#111111')
          if (disposed || dark !== isDark()) return
          drawCard(cardCanvas, logo, dark)
          map.needsUpdate = true
          sprite.visible = true
          draw()
        } catch {
          // Sin ese logo la escena sigue siendo válida: se queda oculto.
        }
      }
      redraws.push(redraw)
    })
    return ring
  })

  // ── Contenedores ──────────────────────────────────────────────────────────
  const containers = createContainers(() => draw())
  world.add(containers.group)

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
    lineMaterial.color = new Color(dark ? '#38c8ff' : '#0b8fc4')
    lineMaterial.opacity = dark ? 0.32 : 0.35
    pulseMaterial.color = new Color(dark ? '#9be6ff' : '#0b8fc4')
    dustMaterial.color = new Color(dark ? '#7fdcff' : '#4a9fc4')
    dustMaterial.opacity = dark ? 0.55 : 0.4
    for (const redraw of redraws) redraw()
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
    camera.far = distance * 3
    camera.updateProjectionMatrix()

    photoWidth = target.width
    const x = target.left + target.width / 2 - (box.left + box.width / 2)
    const y = box.top + box.height / 2 - (target.top + target.height / 2)
    silhouette.position.set(x, y, 0)
    silhouette.scale.set(target.width, target.height, 1)
    world.position.set(x, y, 0)
    dust.scale.setScalar(photoWidth)
    containers.group.scale.setScalar(photoWidth)
    containers.group.position.set(0, CONTAINERS_Y * photoWidth, 0.3 * photoWidth)

    orbits.forEach((orbit, i) => {
      rings[i].position.y = orbit.height * photoWidth
      rings[i].scale.setScalar(orbit.radius * photoWidth)
    })
    const card = Math.max(photoWidth * 0.125, 40)
    cards.forEach(({ sprite }, i) => {
      const orbit = orbits[Math.floor(i / orbits[0].logos.length)]
      sprite.scale.setScalar(card / (orbit.radius * photoWidth))
    })
    pulseMaterial.size = photoWidth * 0.013
    dustMaterial.size = photoWidth * 0.006
    draw()
  }

  // ── Animación ─────────────────────────────────────────────────────────────
  const pointer = { x: 0, y: 0 }
  let time = 0
  let last = 0

  function draw() {
    if (disposed) return
    const intro = still ? 1 : 1 - (1 - Math.min(time / 1.4, 1)) ** 3
    world.scale.setScalar(0.7 + 0.3 * intro)
    lineMaterial.opacity = (isDark() ? 0.32 : 0.35) * intro
    for (const { sprite, material, phase, speed } of cards) {
      const angle = phase + time * speed
      sprite.position.set(Math.cos(angle), 0, Math.sin(angle))
      // Más tenue cuanto más lejos: refuerza la profundidad.
      material.opacity = intro * (0.72 + 0.28 * Math.sin(angle))
    }
    for (const { points, speed } of pulses) points.rotation.y = -time * speed
    containers.update(still ? null : time)
    dust.rotation.y = Math.sin(time * 0.1) * 0.12
    renderer.render(scene, camera)
  }

  const tick = (now: number) => {
    // El tope evita un salto al volver de otra pestaña.
    const delta = Math.min((now - last) / 1000, 0.05)
    last = now
    time += delta
    const ease = 1 - Math.exp(-delta * 5)
    world.rotation.y += (pointer.x * 0.22 - world.rotation.y) * ease
    world.rotation.x += (pointer.y * 0.12 - world.rotation.x) * ease
    draw()
  }

  const updateLoop = () => {
    renderer.setAnimationLoop(!still && visible && !paused && !disposed ? tick : null)
  }

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    pointer.x = event.clientX / window.innerWidth - 0.5
    pointer.y = event.clientY / window.innerHeight - 0.5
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
  window.addEventListener('pointermove', onPointerMove, { passive: true })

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
      window.removeEventListener('pointermove', onPointerMove)
      photoTexture.dispose()
      containers.dispose()
      scene.traverse((object) => {
        if (object instanceof Mesh || object instanceof Points || object instanceof LineLoop) {
          object.geometry.dispose()
        }
      })
      for (const { material } of cards) {
        material.map?.dispose()
        material.dispose()
      }
      for (const material of [silhouetteMaterial, lineMaterial, pulseMaterial, dustMaterial]) {
        material.dispose()
      }
      renderer.dispose()
    },
  }
}

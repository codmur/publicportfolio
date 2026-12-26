import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
} from 'three'

/** Rejilla de puntos: muchas columnas, porque ocupa todo el ancho. */
const COLUMNS = 150
const ROWS = 64
const WIDTH = 34
const DEPTH = 17

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixel;
  uniform vec2 uPointer;
  varying float vHeight;
  varying float vFade;

  void main() {
    vec3 p = position;
    float h = sin(p.x * 0.42 + uTime * 0.5) * 0.42
      + sin(p.z * 0.65 - uTime * 0.4 + p.x * 0.18) * 0.38
      + sin((p.x + p.z) * 0.95 + uTime * 0.7) * 0.14;
    // El ratón levanta una loma suave a su paso.
    float d = distance(p.xz, uPointer);
    h += 0.75 * exp(-d * d * 0.22);
    p.y += h;
    vHeight = clamp(h * 0.55 + 0.5, 0.0, 1.0);

    vec4 view = modelViewMatrix * vec4(p, 1.0);
    float far = -view.z;
    // Se pierde hacia el horizonte y también justo delante de la cámara.
    vFade = smoothstep(19.0, 8.0, far) * smoothstep(2.0, 4.5, far);
    gl_Position = projectionMatrix * view;
    gl_PointSize = uPixel * (0.7 + vHeight * 0.9) * 15.0 / far;
  }
`

const fragmentShader = /* glsl */ `
  uniform vec3 uLow;
  uniform vec3 uHigh;
  uniform float uOpacity;
  varying float vHeight;
  varying float vFade;

  void main() {
    float r = length(gl_PointCoord - 0.5);
    float dot = smoothstep(0.5, 0.3, r);
    gl_FragColor = vec4(mix(uLow, uHigh, vHeight), dot * vFade * uOpacity * (0.3 + 0.7 * vHeight));
    #include <colorspace_fragment>
  }
`

export interface Waves {
  setPaused: (paused: boolean) => void
  dispose: () => void
}

/** Mar de puntos del fondo. Lanza un error si no hay WebGL. */
export function createWaves(canvas: HTMLCanvasElement, still: boolean, startPaused: boolean): Waves {
  const renderer = new WebGLRenderer({ canvas, alpha: true, powerPreference: 'low-power' })
  const ratio = Math.min(window.devicePixelRatio, 1.5)
  renderer.setPixelRatio(ratio)

  const scene = new Scene()
  const camera = new PerspectiveCamera(45, 1, 0.5, 40)
  camera.position.set(0, 3.1, 8.5)
  camera.lookAt(0, 0.6, -2)

  const positions: number[] = []
  for (let row = 0; row < ROWS; row++) {
    for (let column = 0; column < COLUMNS; column++) {
      positions.push(
        (column / (COLUMNS - 1) - 0.5) * WIDTH,
        0,
        (row / (ROWS - 1) - 0.72) * DEPTH,
      )
    }
  }
  const geometry = new BufferGeometry().setAttribute(
    'position',
    new Float32BufferAttribute(positions, 3),
  )
  const uniforms = {
    uTime: { value: 0 },
    uPixel: { value: ratio * 2.4 },
    // Lejos de la vista hasta que haya un ratón.
    uPointer: { value: new Vector2(0, 60) },
    uLow: { value: new Color() },
    uHigh: { value: new Color() },
    uOpacity: { value: 1 },
  }
  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    transparent: true,
    depthWrite: false,
  })
  const points = new Points(geometry, material)
  points.frustumCulled = false
  scene.add(points)

  let disposed = false
  let paused = startPaused
  let visible = true
  let last = 0
  const target = new Vector2(0, 60)

  const draw = () => {
    if (!disposed) renderer.render(scene, camera)
  }
  const tick = (now: number) => {
    const delta = Math.min((now - last) / 1000, 0.05)
    last = now
    uniforms.uTime.value += delta
    uniforms.uPointer.value.lerp(target, 1 - Math.exp(-delta * 3))
    draw()
  }
  const updateLoop = () => {
    renderer.setAnimationLoop(!still && !paused && visible && !disposed ? tick : null)
  }

  const applyTheme = () => {
    const dark = document.documentElement.classList.contains('dark')
    uniforms.uLow.value.set(dark ? '#3b4fd8' : '#7c8cf0')
    uniforms.uHigh.value.set(dark ? '#35d0ff' : '#0a9bd6')
    uniforms.uOpacity.value = dark ? 0.9 : 0.75
    draw()
  }
  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas
    if (!width || !height) return
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    draw()
  }
  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    const box = canvas.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width - 0.5
    const y = (event.clientY - box.top) / box.height
    target.set(x * 14, (y - 0.5) * 9)
  }

  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(canvas)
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
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    },
  }
}

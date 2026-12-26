import {
  Box2,
  BoxGeometry,
  Color,
  ConeGeometry,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  Raycaster,
  Vector2,
  Vector3,
  type BufferGeometry,
  type Camera,
} from 'three'
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js'
import claude from './logos3d/claude.svg?raw'
import docker from './logos3d/docker.svg?raw'
import nodejs from './logos3d/nodejs.svg?raw'
import openai from './logos3d/openai.svg?raw'
import postgresql from './logos3d/postgresql.svg?raw'
import react from './logos3d/react.svg?raw'
import typescript from './logos3d/typescript.svg?raw'

/**
 * Los logos como figuras de metal, modeladas a partir de su propio SVG.
 *
 * Posición y tamaño son fracciones del ancho de la foto, con el origen en su
 * centro. `turn` y `tilt` son hacia dónde mira cada una.
 */
interface Spec {
  /** Sin SVG se modela la gema de Ethereum. */
  svg?: string
  color: string
  /** Color en el tema claro, si el normal no contrasta. */
  light?: string
  /** El primer trazo del SVG es una placa que se ve a través del resto. */
  plate?: string
  x: number
  y: number
  z: number
  size: number
  turn: number
  tilt: number
}

const SPECS: Spec[] = [
  { svg: claude, color: '#e07b58', x: -0.55, y: 0.2, z: 0.05, size: 0.19, turn: 0.45, tilt: 0.1 },
  { svg: react, color: '#38c4ee', light: '#12aeda', x: 0.43, y: 0.37, z: -0.05, size: 0.24, turn: -0.5, tilt: 0.15 },
  { svg: docker, color: '#2496ed', x: 0.56, y: 0.07, z: 0.05, size: 0.21, turn: -0.5, tilt: 0.05 },
  { color: '#7b93f5', light: '#627eea', x: -0.4, y: 0.45, z: -0.05, size: 0.18, turn: 0.4, tilt: 0.12 },
  { svg: typescript, plate: '#ffffff', color: '#2f7fd0', x: -0.57, y: -0.08, z: 0.1, size: 0.14, turn: 0.55, tilt: 0.05 },
  { svg: postgresql, color: '#4585bd', light: '#336791', x: 0.5, y: -0.22, z: 0.18, size: 0.18, turn: -0.5, tilt: -0.05 },
  { svg: nodejs, color: '#5fa04e', x: -0.46, y: -0.33, z: 0.15, size: 0.18, turn: 0.5, tilt: -0.1 },
  { svg: openai, color: '#f1f5f7', light: '#23282c', x: 0.17, y: 0.51, z: -0.05, size: 0.15, turn: -0.3, tilt: 0.15 },
]

const SPIN_EVERY = 1.9

/** Da grosor al logo y lo deja centrado, con el lado mayor de 1. */
function extrudeLogo(svg: string, withPlate: boolean) {
  const paths = new SVGLoader().parse(svg).paths
  const box = svg.match(/viewBox="0 0 (\d+)/)
  const unit = Number(box?.[1] ?? 24)
  const extrude = (list: typeof paths, depth: number) =>
    new ExtrudeGeometry(
      list.flatMap((path) => path.toShapes()),
      {
        depth: depth * unit,
        bevelSize: 0.006 * unit,
        bevelThickness: 0.02 * unit,
        bevelSegments: 3,
        curveSegments: 10,
      },
    ).translate(0, 0, (-depth * unit) / 2)

  const face = extrude(withPlate ? paths.slice(1) : paths, 0.16)
  // La placa es una caja lisa y algo encogida: con bisel asomaría su borde.
  let plate: BufferGeometry | null = null
  if (withPlate) {
    const area = new Box2().setFromPoints(paths[0].toShapes()[0].getPoints())
    const size = area.getSize(new Vector2()).multiplyScalar(0.96)
    const middle = area.getCenter(new Vector2())
    plate = new BoxGeometry(size.x, size.y, 0.08 * unit).translate(middle.x, middle.y, 0)
  }
  face.computeBoundingBox()
  // Se leen antes de mover nada: al mover la geometría, la caja cambia.
  const center = face.boundingBox!.getCenter(new Vector3())
  const extent = face.boundingBox!.getSize(new Vector3())
  const scale = 1 / Math.max(extent.x, extent.y)
  for (const geometry of [face, plate]) {
    // En un SVG la Y va hacia abajo: se gira en vez de reflejarse, para no
    // dejar las caras del revés.
    geometry
      ?.translate(-center.x, -center.y, 0)
      .rotateX(Math.PI)
      .scale(scale, scale, scale)
  }
  return { face, plate }
}

/** Las dos pirámides de Ethereum, separadas como en su logo. */
function ethereumGem() {
  return [
    new ConeGeometry(0.34, 0.58, 4).translate(0, 0.21, 0),
    new ConeGeometry(0.34, 0.36, 4).rotateX(Math.PI).translate(0, -0.32, 0),
  ]
}

export function createFigures() {
  const group = new Group()
  const geometries: BufferGeometry[] = []
  const materials: MeshStandardMaterial[] = []

  const metal = (color: string, flatShading = false) => {
    const material = new MeshStandardMaterial({
      color,
      metalness: 0.35,
      roughness: 0.3,
      flatShading,
    })
    materials.push(material)
    return material
  }

  const figures = SPECS.map((spec, i) => {
    const body = new Group()
    const material = metal(spec.color, !spec.svg)
    const add = (geometry: BufferGeometry, look: MeshStandardMaterial) => {
      geometries.push(geometry)
      const mesh = new Mesh(geometry, look)
      mesh.userData.index = i
      body.add(mesh)
    }
    if (spec.svg) {
      const { face, plate } = extrudeLogo(spec.svg, Boolean(spec.plate))
      add(face, material)
      if (plate && spec.plate) add(plate, metal(spec.plate))
    } else {
      for (const geometry of ethereumGem()) add(geometry, material)
    }
    body.scale.setScalar(spec.size)
    group.add(body)
    return { ...spec, body, material, spin: 0, goal: 0, phase: i * 1.7 }
  })

  const ray = new Raycaster()
  let nextSpin = 3
  let turn = 0
  const spin = (figure: (typeof figures)[number]) => {
    if (figure.goal - figure.spin < 1) figure.goal += Math.PI * 2
  }

  return {
    group,
    setTheme(dark: boolean) {
      for (const { material, color, light } of figures) {
        material.color = new Color(dark ? color : (light ?? color))
      }
    },
    /** `time` a `null` las deja quietas en su sitio. */
    update(time: number | null, delta: number) {
      if (time !== null && time > nextSpin) {
        // De vez en cuando una da una vuelta, por turnos.
        nextSpin = time + SPIN_EVERY
        spin(figures[(turn++ * 3) % figures.length])
      }
      const clock = time ?? 0
      figures.forEach((figure, i) => {
        const { body, phase } = figure
        figure.spin += (figure.goal - figure.spin) * (1 - Math.exp(-2.6 * delta))
        // Entran cayendo, una detrás de otra, con un pequeño rebote.
        const t = time === null ? 9 : Math.max(0, time - i * 0.11)
        const drop = 1.3 * Math.exp(-3.4 * t) * Math.cos(5.2 * t)
        body.position.set(
          figure.x,
          figure.y + drop + Math.sin(clock * 0.9 + phase) * 0.016,
          figure.z,
        )
        body.rotation.set(
          figure.tilt + Math.cos(clock * 0.7 + phase) * 0.08,
          figure.turn + Math.sin(clock * 0.55 + phase) * 0.25 + figure.spin + drop * 2.5,
          Math.sin(clock * 0.4 + phase) * 0.06,
        )
      })
    },
    /** Hace girar la figura que haya bajo el puntero. */
    touch(point: Vector2, camera: Camera) {
      ray.setFromCamera(point, camera)
      const hit = ray.intersectObjects(group.children)[0]
      if (hit) spin(figures[hit.object.userData.index])
    },
    dispose() {
      for (const item of [...geometries, ...materials]) item.dispose()
    },
  }
}

export const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons'
export const AI_ICONS = 'https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1/icons'

/** Carga un SVG con tamaño explícito: Firefox no dibuja los que no lo llevan. */
export async function loadLogo(url: string, ink: string) {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`${response.status} ${url}`)
  const doc = new DOMParser().parseFromString(await response.text(), 'image/svg+xml')
  const svg = doc.documentElement
  svg.setAttribute('width', '128')
  svg.setAttribute('height', '128')
  svg.setAttribute('color', ink)
  const blob = new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml' })
  const src = URL.createObjectURL(blob)
  try {
    const image = new Image()
    image.src = src
    await image.decode()
    return image
  } finally {
    URL.revokeObjectURL(src)
  }
}

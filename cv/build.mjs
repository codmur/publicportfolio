/**
 * Genera los CV en PDF (`pnpm cv`) con Chrome o Edge sin ventana.
 * Necesita conexión para cargar las tipografías. Si el navegador no está en una
 * ruta habitual, indícala en la variable CHROME_PATH.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { cvs } from './content.mjs'

const publicDir = fileURLToPath(new URL('../public/', import.meta.url))
const browser = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((path) => path && existsSync(path))
if (!browser) throw new Error('No encuentro Chrome ni Edge: indica su ruta en CHROME_PATH')

const css = readFileSync(new URL('./cv.css', import.meta.url), 'utf8')
const photo = readFileSync(join(publicDir, 'profile-hero.webp')).toString('base64')

const section = (title, body) => `<section><h2>${title}</h2><div>${body}</div></section>`
const list = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`
const link = (text, href) => (href ? `<a href="${href}">${text}</a>` : text)

const page = (cv) => `<!doctype html>
<html lang="${cv.lang}"><head><meta charset="utf-8"><title>${cv.title}</title><style>${css}</style></head><body>
<header>
  <div>
    <h1>Juan Peñalver</h1>
    <p class="role">${cv.role}</p>
    <p class="contact"><span>${cv.place}</span>${cv.contact.map(([text, href]) => `<span>${link(text, href)}</span>`).join('')}</p>
  </div>
  ${cv.photo ? `<div class="photo"><img alt="Juan Peñalver" src="data:image/webp;base64,${photo}"></div>` : ''}
</header>
${section(cv.headings.profile, `<p>${cv.profile}</p>`)}
${section(
  cv.headings.experience,
  cv.experience
    .map((job) => `<article><h3>${job.title}<time>${job.date}</time></h3><p class="place">${job.place}</p>${list(job.items)}</article>`)
    .join(''),
)}
${section(
  cv.headings.projects,
  cv.projects.map(([name, url, text]) => `<p class="row"><b>${link(name, url)}.</b> ${text}</p>`).join(''),
)}
${section(cv.headings.skills, cv.skills.map(([name, text]) => `<p class="row"><b>${name}:</b> ${text}</p>`).join(''))}
${section(
  cv.headings.education,
  cv.education.map(([date, title, place]) => `<h3>${title}<time>${date}</time></h3><p class="place">${place}</p>`).join(''),
)}
${section(cv.headings.courses, list(cv.courses))}
${section(cv.headings.languages, `<p>${cv.languages.join(' · ')}</p>`)}
</body></html>`

const temp = mkdtempSync(join(tmpdir(), 'cv-'))
try {
  for (const cv of cvs) {
    const html = join(temp, `${cv.lang}.html`)
    writeFileSync(html, page(cv))
    execFileSync(browser, [
      '--headless=new',
      '--disable-gpu',
      `--user-data-dir=${join(temp, 'profile')}`,
      '--no-pdf-header-footer',
      '--virtual-time-budget=10000',
      `--print-to-pdf=${join(publicDir, cv.file)}`,
      pathToFileURL(html).href,
    ], { stdio: 'ignore' })
    const pages = readFileSync(join(publicDir, cv.file), 'latin1').match(/\/Type\s*\/Page\b/g)?.length
    if (pages !== 1) throw new Error(`${cv.file} ocupa ${pages} páginas y debe caber en una: recorta el texto`)
    console.log(`public/${cv.file}`)
  }
} finally {
  rmSync(temp, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 })
}

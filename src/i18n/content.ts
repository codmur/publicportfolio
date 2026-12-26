import { defaultProjects, type Project } from '#/data/projects'
import { technologyGroups } from '#/data/technologies'
import type { Locale } from './index'
import { projectsEn, termsEn } from './data.en'

const term = (text: string) => termsEn[text] ?? text

const englishProjects: Project[] = defaultProjects.map((project) => {
  const { alts, ...text } = projectsEn[project.id] ?? {}
  return {
    ...project,
    ...text,
    tags: project.tags.map(term),
    images: project.images?.map((image, i) => ({ ...image, alt: alts?.[i] ?? image.alt })),
  }
})

const englishTechnologies = technologyGroups.map(({ title, items }) => ({
  title: term(title),
  items: items.map((item) => ({ ...item, name: term(item.name), desc: term(item.desc) })),
}))

export const getProjects = (locale: Locale) => (locale === 'en' ? englishProjects : defaultProjects)
export const getTechnologies = (locale: Locale) =>
  locale === 'en' ? englishTechnologies : technologyGroups

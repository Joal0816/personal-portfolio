import { test, expect } from '@playwright/test'
import {
  certifications,
  navLinks,
  projectCategories,
  projects,
  sortProjects,
} from '../../lib/portfolio-data'

const EXPECTED_NAV_HREFS = [
  '#projects',
  '#about',
  '#certifications',
  '#contact',
] as const

test.describe('lib/portfolio-data invariants', () => {
  test('every project has non-empty title, category, description, image and tags', () => {
    expect(projects.length, 'at least one project').toBeGreaterThan(0)

    for (const project of projects) {
      const label = project.title || '(untitled project)'
      expect(project.title.trim(), `title of ${label}`).not.toBe('')
      expect(project.category.trim(), `category of ${label}`).not.toBe('')
      if (project.role !== undefined) {
        expect(project.role.trim(), `role of ${label}`).not.toBe('')
      }
      expect(project.description.trim(), `description of ${label}`).not.toBe('')
      expect(project.image.trim(), `image of ${label}`).not.toBe('')
      expect(project.tags.length, `tags of ${label}`).toBeGreaterThan(0)
      for (const tag of project.tags) {
        expect(tag.trim(), `a tag of ${label}`).not.toBe('')
      }
    }
  })

  test('every project category belongs to projectCategories', () => {
    for (const project of projects) {
      expect(projectCategories, `category of "${project.title}"`).toContain(project.category)
    }
  })

  test('every certification has non-empty name, issuer, date and image', () => {
    expect(certifications.length, 'at least one certification').toBeGreaterThan(0)

    for (const cert of certifications) {
      const label = cert.name || '(unnamed cert)'
      expect(cert.name.trim(), 'cert name').not.toBe('')
      expect(cert.issuer.trim(), `issuer of ${label}`).not.toBe('')
      expect(cert.date.trim(), `date of ${label}`).not.toBe('')
      expect(cert.image.trim(), `image of ${label}`).not.toBe('')
    }
  })

  test('secondary categories and extra deployed links stay valid', () => {
    for (const project of projects) {
      for (const extra of project.secondaryCategories ?? []) {
        expect(projectCategories).toContain(extra)
      }
      for (const link of project.additionalLinks ?? []) {
        expect(link.label.trim()).not.toBe('')
        expect(new URL(link.href).protocol).toBe('https:')
      }
    }
    const slide = projects.find((project) => project.title.startsWith('S.L.I.D.E.'))
    expect(slide?.additionalLinks?.map((link) => link.href)).toContain('https://slide.joalvergs.tech')
  })

  test('certification names are unique', () => {
    const names = certifications.map((cert) => cert.name)
    expect(new Set(names).size, `duplicate names in ${JSON.stringify(names)}`).toBe(names.length)
  })

  test('navLinks hrefs are exactly the four section anchors', () => {
    expect(navLinks.map((link) => link.href)).toEqual([...EXPECTED_NAV_HREFS])
    expect(navLinks, 'exactly four nav links').toHaveLength(4)
    for (const link of navLinks) {
      expect(link.label.trim(), 'nav label').not.toBe('')
    }
  })

  test('selected work entries declare a Live or In progress status', () => {
    const selected = projects.filter((project) => project.featured)
    expect(selected.length).toBeGreaterThan(0)
    for (const project of selected) {
      expect(['Live', 'In progress'], `status of ${project.title}`).toContain(project.status)
    }
  })

  test('project dates have evidence and undated unpinned work stays last in either direction', () => {
    for (const project of projects.filter((project) => project.date)) {
      expect(project.date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(project.dateLabel).toBeTruthy()
      expect(project.dateSource || project.dateEvidence).toBeTruthy()
      if (project.dateEvidence) expect(project.dateEvidence.trim()).not.toBe('')
    }
    for (const order of ['newest', 'oldest'] as const) {
      const sorted = sortProjects(projects, order)
      const pinnedCount = projects.filter((project) => project.pinned).length
      expect(sorted.slice(0, pinnedCount).every((project) => project.pinned)).toBe(true)
      const unpinned = sorted.filter((project) => !project.pinned)
      const known = unpinned.filter((project) => project.date).map((project) => project.date!)
      const expected = [...known].sort()
      if (order === 'newest') expected.reverse()
      expect(known).toEqual(expected)
      expect(unpinned.slice(known.length).every((project) => !project.date)).toBe(true)
    }
  })

  test('certificates sort newest first and include previews', () => {
    expect(certifications[0].name).toBe('NASA Space Apps Challenge Iligan City 2026 — Certificate of Recognition')
    const dates = certifications.map((certificate) => certificate.sortDate)
    expect(dates).toEqual([...dates].sort().reverse())
    for (const certificate of certifications) expect(certificate.preview).toBeTruthy()
  })
})

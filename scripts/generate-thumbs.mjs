import { chromium } from '@playwright/test'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { certifications, projects } from '../lib/portfolio-data.ts'

// Derives small list thumbnails and mid-size display images from the source
// screenshots, certificate previews and scans. Run after replacing an image:
//   pnpm run generate:thumbs
const root = resolve(import.meta.dirname, '..')
const publicRoot = resolve(root, 'public')

const targets = [
  ...new Set(
    projects
      .filter((project) => project.image.startsWith('/projects/') && project.image !== '/placeholder.svg')
      .map((project) => project.image),
  ),
].map((image) => {
  const name = image.slice('/projects/'.length).replace(/\.[^.]+$/, '')
  return {
    source: resolve(publicRoot, `.${image}`),
    outputs: [
      { file: `projects/thumbs/${name}.jpg`, width: 360, quality: 0.78 },
      { file: `projects/display/${name}.jpg`, width: 1100, quality: 0.82 },
    ],
  }
})

certifications.forEach((cert, index) => {
  const number = String(index + 1).padStart(2, '0')
  targets.push({
    source: resolve(publicRoot, `.${cert.preview}`),
    outputs: [
      { file: `certificates/thumbs/${number}.jpg`, width: 520, quality: 0.8 },
      { file: `certificates/display/${number}.jpg`, width: 1000, quality: 0.82 },
    ],
  })
})

const browser = await chromium.launch()
const page = await browser.newPage()
await page.setContent('<html><body></body></html>')

async function render(source, width, quality) {
  const ext = source.toLowerCase().endsWith('.png') ? 'image/png' : 'image/jpeg'
  const dataUrl = `data:${ext};base64,${readFileSync(source).toString('base64')}`
  return page.evaluate(
    async ({ dataUrl: url, width: targetWidth, quality: targetQuality }) => {
      const blob = await (await fetch(url)).blob()
      const bitmap = await createImageBitmap(blob)
      const scale = Math.min(1, targetWidth / bitmap.width)
      const width = Math.max(1, Math.round(bitmap.width * scale))
      const height = Math.max(1, Math.round(bitmap.height * scale))
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      const context = canvas.getContext('2d')
      context.fillStyle = '#fbf7ec'
      context.fillRect(0, 0, width, height)
      context.drawImage(bitmap, 0, 0, width, height)
      return canvas.toDataURL('image/jpeg', targetQuality)
    },
    { dataUrl, width, quality },
  )
}

let written = 0
for (const target of targets) {
  for (const output of target.outputs) {
    const destination = resolve(publicRoot, output.file)
    mkdirSync(resolve(destination, '..'), { recursive: true })
    const encoded = await render(target.source, output.width, output.quality)
    writeFileSync(destination, Buffer.from(encoded.split(',')[1], 'base64'))
    written += 1
  }
}

await browser.close()
console.log(`Generated ${written} image derivatives from ${targets.length} sources.`)

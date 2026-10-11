import { readFileSync, existsSync, writeFileSync, mkdirSync } from 'node:fs'
import { createHighlighter } from 'shiki'
import ts from 'typescript'
import { registry } from '../src/effects/registry.ts'
const highlighter = await createHighlighter({ themes: ['github-dark-default'], langs: ['tsx', 'ts'] })
const root = 'src/effects/modules/'
mkdirSync('public/source', { recursive: true })
function collect(stem, files, packages) {
  const lang = existsSync(root + stem + '.tsx') ? 'tsx' : 'ts'
  const name = stem + '.' + lang
  if (files.has(name)) return
  const text = readFileSync(root + name, 'utf8')
  const html = highlighter.codeToHtml(text.trimEnd(), { lang, theme: 'github-dark-default' })
  files.set(name, { name, text, html })
  for (const { fileName } of ts.preProcessFile(text).importedFiles) {
    if (fileName.startsWith('./')) collect(fileName.slice(2), files, packages)
    else if (!packages.some((pkg) => fileName === pkg || fileName.startsWith(pkg + '/'))) {
      throw new Error(name + ' uses an undeclared dependency ' + fileName)
    }
  }
}
const ids = new Set()
const slugs = new Set()
for (const { id, slug, dependencies } of registry) {
  if (ids.has(id) || slugs.has(slug)) throw new Error('Duplicate registry entry ' + id + ' / ' + slug)
  ids.add(id)
  slugs.add(slug)
  const files = new Map()
  collect(slug, files, ['react', ...dependencies])
  writeFileSync('public/source/' + slug + '.json', JSON.stringify([...files.values()]))
}
highlighter.dispose()
console.log('Highlighted ' + registry.length + ' implementation bundles.')

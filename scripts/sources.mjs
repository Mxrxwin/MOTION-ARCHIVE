import { readFileSync, existsSync, writeFileSync, mkdirSync } from 'node:fs'
import { createHighlighter } from 'shiki'
import ts from 'typescript'
import { registry } from '../src/effects/registry.ts'
const highlighter = await createHighlighter({ themes: ['github-dark-default'], langs: ['tsx', 'ts'] })
const root = 'src/effects/modules/'
mkdirSync('public/source', { recursive: true })
function collect(stem, files) {
  const lang = existsSync(root + stem + '.tsx') ? 'tsx' : 'ts'
  const name = stem + '.' + lang
  if (files.has(name)) return
  const text = readFileSync(root + name, 'utf8')
  const html = highlighter.codeToHtml(text.trimEnd(), { lang, theme: 'github-dark-default' })
  files.set(name, { name, text, html })
  for (const { fileName } of ts.preProcessFile(text).importedFiles) {
    if (fileName.startsWith('./')) collect(fileName.slice(2), files)
  }
}
for (const { slug } of registry) {
  const files = new Map()
  collect(slug, files)
  writeFileSync('public/source/' + slug + '.json', JSON.stringify([...files.values()]))
}
highlighter.dispose()
console.log('Highlighted ' + registry.length + ' implementation bundles.')

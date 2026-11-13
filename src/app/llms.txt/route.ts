import { origin, reference, repo, summary } from '@/site'
import { registry } from '@/effects/registry'

export const dynamic = 'force-static'
export function GET() {
  const lines = [
    '# Motion Archive',
    '',
    '> ' + summary,
    '',
    '## Explore',
    '',
    '- [Interactive landing page](' +
      origin +
      '/): Dark, grid-based typography, a pointer-responsive particle wave and scroll-driven transformations.',
    '- [Effect catalog](' +
      origin +
      '/components): Live parameters, installation guides and copyable React components.',
    '- [Design reference index](' + origin + '/effects): Browse by interaction and rendering technique.',
    '- [GitHub repository](' + repo + '): Project source and contribution instructions.',
    '',
    '## Effect references',
    '',
    ...registry.map(
      (e) =>
        '- [' +
        e.title +
        '](' +
        origin +
        reference(e.slug) +
        '): ' +
        e.description +
        ' (' +
        e.technologies.join(', ') +
        ')',
    ),
    '',
  ]
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}

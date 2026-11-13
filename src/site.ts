import type { Metadata } from 'next'

export const origin = 'https://motion-archive-pi.vercel.app'
export const repo = 'https://github.com/Mxrxwin/MOTION-ARCHIVE'
export const reference = (slug: string) => '/effects/' + slug
export const source = (slug: string) => repo + '/blob/main/src/effects/modules/' + slug + '.tsx'
export const summary =
  'Interactive web design references with live React demos and TypeScript source. Explore WebGL backgrounds, Three.js scenes, GSAP scroll animations and ASCII art.'

export function pageMeta(path: string, title: string, description: string, image = '/share'): Metadata {
  const url = origin + path
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      siteName: 'Motion Archive',
      url,
      title,
      description,
      images: [{ url: origin + image, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [origin + image] },
  }
}

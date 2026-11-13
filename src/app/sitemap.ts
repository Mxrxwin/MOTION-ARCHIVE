import type { MetadataRoute } from 'next'
import { origin, reference } from '@/site'
import { registry } from '@/effects/registry'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/components', '/effects', ...registry.map((e) => reference(e.slug))].map((path) => ({
    url: origin + path,
  }))
}

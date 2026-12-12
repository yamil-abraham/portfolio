import type { MetadataRoute } from 'next'
import { caseStudyIds } from '@/content/case-studies'
import { SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: 'monthly', priority: 1 },
    ...caseStudyIds.map((id) => ({
      url: `${SITE_URL}/projects/${id}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]
}

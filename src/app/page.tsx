import Closing from '@/components/Closing'
import Featured from '@/components/Featured'
import Hero from '@/components/Hero'
import Story from '@/components/Story'
import StructuredData from '@/components/StructuredData'
import { origin, pageMeta, repo, summary } from '@/site'

export const metadata = pageMeta(
  '/',
  'Motion Archive — Interactive Web Design & Animation References',
  summary,
)

export default function Index() {
  return (
    <main>
      <StructuredData
        data={{
          '@type': 'WebSite',
          name: 'Motion Archive',
          url: origin + '/',
          description: summary,
          inLanguage: 'en',
          sameAs: repo,
        }}
      />
      <Hero />
      <Story />
      <Featured />
      <Closing />
    </main>
  )
}

import { Content } from 'v0-cms/react'
import type { CmsEntry } from 'v0-cms'
import type config from '@/v0-cms.config'
import type { EntryData } from 'v0-cms'

type PortfolioEntry = CmsEntry<EntryData<typeof config, 'portfolio'>>

export function PortfolioSection({
  entry,
  id,
}: {
  entry: PortfolioEntry
  id: string
}) {
  return (
    <section aria-labelledby={`${id}-title`} className="content-section" id={id}>
      <div className="section-heading">
        <h2 id={`${id}-title`}>{entry.data.title}</h2>
      </div>
      <div className="section-content">
        <Content markdown={entry.body} className="cms-content" />
      </div>
    </section>
  )
}

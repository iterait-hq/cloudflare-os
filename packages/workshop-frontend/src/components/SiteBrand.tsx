import { DEFAULT_SITE_NAME } from '@gadgets/workshop-shared/api'
import { useServerConfig, useSiteName } from '../ServerConfigContext'
import { EmbedMark, EmbedWordmark } from './EmbedLogo'
import SiteLogo from './SiteLogo'

/**
 * The deployment's logo and name: the Embed OS wordmark, or the admin's own logo and name once
 * either is set.
 */
export default function SiteBrand({ size, className }: { size: number; className?: string }) {
  const siteName = useSiteName()
  const siteLogo = useServerConfig()?.siteLogo
  if (!siteLogo && siteName === DEFAULT_SITE_NAME) {
    return <EmbedWordmark height={size} label={siteName} />
  }
  return (
    <span className="flex min-w-0 items-center gap-2">
      <SiteLogo size={size} className="shrink-0">
        <EmbedMark size={size} className="shrink-0 text-kumo-strong" />
      </SiteLogo>
      <span className={`truncate font-medium text-kumo-default ${className ?? ''}`}>{siteName}</span>
    </span>
  )
}

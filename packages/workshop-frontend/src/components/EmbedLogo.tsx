import wordmarkBlack from '../assets/embed-wordmark-black.png'
import wordmarkWhite from '../assets/embed-wordmark-white.png'

/** The Embed mark, in the current text color. */
export function EmbedMark({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="180 180 900 900"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M590 205H624L665 246V513H700L890 328L938 374L739 574H590Z" />
      <path d="M364 328L556 518V673H208V646L250 604H492V551L316 375Z" />
      <path d="M698 604H1004L1046 646V673H763V726L932 896L882 944L698 759Z" />
      <path d="M516 703H665V1015L624 1058H590V768H551L363 948L314 900Z" />
    </svg>
  )
}

/** The "embed os" wordmark, black on light and white on dark. */
export function EmbedWordmark({ height, label }: { height: number; label: string }) {
  const width = Math.round((height * 400) / 84)
  return (
    <span role="img" aria-label={label} className="inline-flex shrink-0">
      <img src={wordmarkBlack} alt="" width={width} height={height} className="dark:hidden" />
      <img src={wordmarkWhite} alt="" width={width} height={height} className="hidden dark:block" />
    </span>
  )
}

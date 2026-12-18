import { adPlacements } from '@/lib/ad-tags.mjs'
import { adTags, type AdSlotName } from '@/lib/ads'
import { vendorMarkupLoader } from '@/lib/vendor-tags'

export function AdSlot({
  name,
  label,
  banded,
}: {
  name: AdSlotName
  label: string
  banded?: boolean | 'compact'
}) {
  const tag = adTags[name]
  if (!tag) return null

  const placement = adPlacements[name]
  const loaderScript = vendorMarkupLoader({
    slotName: name,
    label,
    tag,
    media: placement.media,
    width: placement.width,
    height: placement.height,
    rail: placement.rail,
  })
  const railClass = placement.rail ? ` ad-anchor--rail ad-anchor--rail-${placement.rail}` : ''
  const content = (
    <>
      <div className={`ad-anchor ad-anchor--${name}${railClass}`} data-ad-anchor={name} />
      <script data-ad-loader={name} dangerouslySetInnerHTML={{ __html: loaderScript }} />
    </>
  )

  if (banded) {
    return (
      <div className={banded === 'compact' ? 'v3-ad-band v3-ad-band--compact' : 'v3-ad-band'}>
        {content}
      </div>
    )
  }

  return content
}

/** Backwards-compatible alias for V2 imports. */
export const ArticleAdSlot = AdSlot

/**
 * Responsive Leaderboard Pair (avoids mobile 728x90 horizontal overflow):
 * - Renders `728x90` on tablet/desktop (`>= 768px`)
 * - Automatically swaps to `320x50` on mobile (`< 768px`)
 * - Emits nothing if both snippet files are empty.
 */
export function ResponsiveLeaderboard({
  desktopSlot,
  mobileSlot,
  label,
}: {
  desktopSlot: AdSlotName
  mobileSlot: AdSlotName
  label: string
}) {
  const hasDesktop = Boolean(adTags[desktopSlot])
  const hasMobile = Boolean(adTags[mobileSlot])
  if (!hasDesktop && !hasMobile) return null

  return (
    <div className="v3-ad-band">
      {hasDesktop ? <AdSlot name={desktopSlot} label={label} /> : null}
      {hasMobile ? <AdSlot name={mobileSlot} label={label} /> : null}
    </div>
  )
}

/**
 * Dual Fixed Article Side Rails (`>= 1280px` desktop only):
 * - Left: 160x300 sticky viewport rail hugging 64px left of the 896px article column
 * - Right: 160x600 sticky skyscraper hugging 64px right of the 896px article column
 */
export function ArticleSideRails({ label }: { label: string }) {
  const hasLeft = Boolean(adTags['sidebar-160x300-left'])
  const hasRight = Boolean(adTags['sidebar-160x600-right'])
  if (!hasLeft && !hasRight) return null

  return (
    <>
      {hasLeft ? <AdSlot name="sidebar-160x300-left" label={label} /> : null}
      {hasRight ? <AdSlot name="sidebar-160x600-right" label={label} /> : null}
    </>
  )
}

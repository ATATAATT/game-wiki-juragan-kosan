export type DeferredVideoProps = {
  youtubeId: string
  title: string
  poster: string
  width?: number
  height?: number
  caption?: string
  playLabel?: string
}

export function DeferredYouTube({
  youtubeId,
  title,
  poster,
  width = 1280,
  height = 720,
  caption,
  playLabel = 'Play video',
}: DeferredVideoProps) {
  const safeId = youtubeId.replace(/[^A-Za-z0-9_-]/g, '')
  if (!safeId) return null
  return (
    <figure className="deferred-video">
      <div className="deferred-video__stage" data-youtube-embed data-youtube-id={safeId} data-youtube-title={title}>
        <img src={poster} alt={title} width={width} height={height} loading="lazy" />
        <button type="button" className="deferred-video__play" data-youtube-trigger aria-label={`${playLabel}: ${title}`}>
          <span aria-hidden="true">▶</span>
          <b>{playLabel}</b>
        </button>
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  )
}

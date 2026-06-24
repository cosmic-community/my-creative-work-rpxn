interface FeaturedLinkProps {
  url: string
  label?: string
}

export default function FeaturedLink({ url, label }: FeaturedLinkProps) {
  if (!url) return null

  return (
    <section className="py-16">
      <div className="container-page flex flex-col items-center text-center">
        <p className="text-sm uppercase tracking-widest text-ink/50 mb-4">
          Featured
        </p>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-accent text-cream font-semibold text-lg shadow-lg hover:bg-accent-dark transition-colors"
        >
          {label || url}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  )
}
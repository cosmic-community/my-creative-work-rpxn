import { getAbout, getMetafieldValue } from '@/lib/cosmic'

export const metadata = {
  title: 'About | My Creative Work',
}

export default async function AboutPage() {
  const about = await getAbout()

  if (!about) {
    return (
      <div className="py-16 container-page">
        <p className="text-ink/50">About information coming soon.</p>
      </div>
    )
  }

  const name = getMetafieldValue(about.metadata?.name)
  const bio = getMetafieldValue(about.metadata?.bio)
  const ctaLabel = getMetafieldValue(about.metadata?.cta_label)
  const ctaUrl = getMetafieldValue(about.metadata?.cta_url)
  const headshot = about.metadata?.headshot
  const skills: string[] = about.metadata?.skills || []

  return (
    <div className="py-16">
      <div className="container-page max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          {headshot && (
            <div className="md:col-span-1">
              <img
                src={`${headshot.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
                alt={name || 'Headshot'}
                width={300}
                height={300}
                className="w-full rounded-2xl object-cover"
              />
            </div>
          )}

          <div className="md:col-span-2">
            <h1 className="font-display text-4xl font-bold mb-2">
              {name || 'About'}
            </h1>
            {bio && (
              <p className="text-lg text-ink/70 leading-relaxed mb-8">{bio}</p>
            )}

            {skills.length > 0 && (
              <div className="mb-8">
                <h2 className="text-sm uppercase tracking-wider text-ink/50 font-semibold mb-3">
                  Skills
                </h2>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-4 py-1.5 rounded-full bg-ink/5 text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {ctaUrl && (
              <a
                href={ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-cream font-semibold hover:bg-accent-dark transition-colors"
              >
                {ctaLabel || 'Get in touch'} ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
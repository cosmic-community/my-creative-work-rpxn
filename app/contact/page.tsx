import { getContact, getMetafieldValue } from '@/lib/cosmic'
import { SocialLinks } from '@/types'
import FeaturedLink from '@/components/FeaturedLink'

export const metadata = {
  title: 'Contact | My Creative Work',
}

export default async function ContactPage() {
  const contact = await getContact()

  if (!contact) {
    return (
      <div className="py-16 container-page">
        <p className="text-ink/50">Contact information coming soon.</p>
      </div>
    )
  }

  const email = getMetafieldValue(contact.metadata?.email)
  const phone = getMetafieldValue(contact.metadata?.phone)
  const location = getMetafieldValue(contact.metadata?.location)
  const featuredLink = getMetafieldValue(contact.metadata?.featured_link)
  const socialLinks: SocialLinks = contact.metadata?.social_links || {}

  const socialEntries = Object.entries(socialLinks).filter(
    ([, value]) => typeof value === 'string' && value.length > 0
  )

  return (
    <div className="py-16">
      <div className="container-page max-w-3xl text-center">
        <h1 className="font-display text-4xl font-bold mb-4">Get in Touch</h1>
        <p className="text-ink/60 mb-12">
          I'd love to hear from you. Reach out through any of the channels below.
        </p>

        <div className="space-y-4 mb-12">
          {email && (
            <div>
              <span className="text-sm uppercase tracking-wider text-ink/50 block mb-1">
                Email
              </span>
              <a
                href={`mailto:${email}`}
                className="text-lg font-medium text-accent hover:text-accent-dark transition-colors"
              >
                {email}
              </a>
            </div>
          )}
          {phone && (
            <div>
              <span className="text-sm uppercase tracking-wider text-ink/50 block mb-1">
                Phone
              </span>
              <a
                href={`tel:${phone}`}
                className="text-lg font-medium hover:text-accent transition-colors"
              >
                {phone}
              </a>
            </div>
          )}
          {location && (
            <div>
              <span className="text-sm uppercase tracking-wider text-ink/50 block mb-1">
                Location
              </span>
              <span className="text-lg font-medium">{location}</span>
            </div>
          )}
        </div>

        {socialEntries.length > 0 && (
          <div className="flex justify-center flex-wrap gap-4 mb-4">
            {socialEntries.map(([platform, url]) => (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2 rounded-full bg-ink/5 text-sm font-medium capitalize hover:bg-ink/10 transition-colors"
              >
                {platform}
              </a>
            ))}
          </div>
        )}
      </div>

      {featuredLink && <FeaturedLink url={featuredLink} label={featuredLink} />}
    </div>
  )
}
import Link from 'next/link'
import { getProjects, getAbout, getContact, getMetafieldValue } from '@/lib/cosmic'
import Hero from '@/components/Hero'
import ProjectGrid from '@/components/ProjectGrid'
import FeaturedLink from '@/components/FeaturedLink'

export default async function HomePage() {
  const [projects, about, contact] = await Promise.all([
    getProjects(),
    getAbout(),
    getContact(),
  ])

  const name = getMetafieldValue(about?.metadata?.name)
  const bio = getMetafieldValue(about?.metadata?.bio)
  const featuredLink = getMetafieldValue(contact?.metadata?.featured_link)

  const featuredProjects = projects.slice(0, 6)

  return (
    <>
      <Hero name={name} bio={bio} />

      {featuredLink && <FeaturedLink url={featuredLink} label={featuredLink} />}

      <section className="py-12">
        <div className="container-page">
          <div className="flex items-end justify-between mb-10">
            <h2 className="font-display text-3xl font-bold">Selected Work</h2>
            <Link
              href="/projects"
              className="text-sm font-medium text-accent hover:text-accent-dark transition-colors"
            >
              View all →
            </Link>
          </div>
          <ProjectGrid projects={featuredProjects} />
        </div>
      </section>
    </>
  )
}
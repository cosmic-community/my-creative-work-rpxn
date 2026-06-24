// app/projects/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getProject, getProjects, getMetafieldValue } from '@/lib/cosmic'
import { CosmicImage } from '@/types'

export async function generateStaticParams() {
  const projects = await getProjects()
  return projects.map((project) => ({ slug: project.slug }))
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = await getProject(slug)

  if (!project) {
    notFound()
  }

  const description = getMetafieldValue(project.metadata?.description)
  const category = getMetafieldValue(project.metadata?.category)
  const projectUrl = getMetafieldValue(project.metadata?.project_url)
  const featuredImage = project.metadata?.featured_image
  const gallery: CosmicImage[] = project.metadata?.gallery || []

  return (
    <article className="py-16">
      <div className="container-page max-w-4xl">
        <Link
          href="/projects"
          className="text-sm text-accent hover:text-accent-dark transition-colors"
        >
          ← Back to projects
        </Link>

        <div className="mt-6 mb-8">
          {category && (
            <span className="text-xs uppercase tracking-wider text-accent font-semibold">
              {category}
            </span>
          )}
          <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2">
            {project.title}
          </h1>
        </div>

        {featuredImage && (
          <img
            src={`${featuredImage.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
            alt={project.title}
            width={800}
            height={450}
            className="w-full rounded-2xl mb-10 object-cover"
          />
        )}

        {description && (
          <div className="prose max-w-none text-lg text-ink/70 leading-relaxed mb-10">
            <p>{description}</p>
          </div>
        )}

        {projectUrl && (
          <a
            href={projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-cream font-semibold hover:bg-accent-dark transition-colors mb-12"
          >
            Visit Project ↗
          </a>
        )}

        {gallery.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
            {gallery.map((image, index) => (
              <img
                key={index}
                src={`${image.imgix_url}?w=1000&h=750&fit=crop&auto=format,compress`}
                alt={`${project.title} gallery image ${index + 1}`}
                width={500}
                height={375}
                className="w-full rounded-xl object-cover"
              />
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
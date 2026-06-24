import Link from 'next/link'
import { Project } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const featuredImage = project.metadata?.featured_image
  const description = getMetafieldValue(project.metadata?.description)
  const category = getMetafieldValue(project.metadata?.category)

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-shadow border border-ink/5"
    >
      <div className="aspect-[4/3] overflow-hidden bg-ink/5">
        {featuredImage && (
          <img
            src={`${featuredImage.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
            alt={project.title}
            width={400}
            height={300}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )}
      </div>
      <div className="p-6">
        {category && (
          <span className="text-xs uppercase tracking-wider text-accent font-semibold">
            {category}
          </span>
        )}
        <h3 className="font-display text-xl font-bold mt-1 mb-2">
          {project.title}
        </h3>
        {description && (
          <p className="text-sm text-ink/60 line-clamp-2">{description}</p>
        )}
      </div>
    </Link>
  )
}
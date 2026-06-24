import { getProjects } from '@/lib/cosmic'
import ProjectGrid from '@/components/ProjectGrid'

export const metadata = {
  title: 'Projects | My Creative Work',
}

export default async function ProjectsPage() {
  const projects = await getProjects()

  return (
    <div className="py-16">
      <div className="container-page">
        <h1 className="font-display text-4xl font-bold mb-3">Projects</h1>
        <p className="text-ink/60 mb-12">
          A collection of creative work and personal projects.
        </p>
        <ProjectGrid projects={projects} />
      </div>
    </div>
  )
}
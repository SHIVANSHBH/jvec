'use client'

import { useState } from 'react'
import HeroBanner from '@/components/HeroBanner'
import ProjectCard from '@/components/ProjectCard'
import ProjectModal from '@/components/ProjectModal'
import { projects } from '@/data/projects'

export default function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <>
      <HeroBanner
        title="Our Completed Projects"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Our Projects' },
        ]}
      />

      <section className="section-padding">
        <div className="container-page">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-accent font-bold text-sm uppercase tracking-widest">Completed Projects</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-heading mt-3 mb-4">Successfully Delivered</h2>
            <p className="text-slate-500 text-lg leading-relaxed">
              We have concluded a number of projects across the industry. Due to our reliability and consistency in work,
              we are able to satisfy the exact requirement of clients. Following are images of projects successfully
              completed by J. V ENGG. &amp; CONVEYORS PVT. LTD.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} onClick={setSelectedProject} />
            ))}
          </div>
        </div>
      </section>

      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </>
  )
}

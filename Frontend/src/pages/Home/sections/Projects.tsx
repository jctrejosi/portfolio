import { useCallback, useState } from 'react'

import { ArrowUpRightIcon } from '@/components/icons'
import { ProjectModal } from '@/components/ProjectModal'
import { Section } from '@/components/Section'
import { projects, sections, type Project } from '@/pages/Home/sources'

export const Projects = () => {
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const closeModal = useCallback(() => setActiveProject(null), [])

  return (
    <Section {...sections.projects} className="section--projects">
      <ul className="list">
        {projects.map((project) => {
          const { name, type, image, description } = project

          return (
            <li className="list-item" key={name}>
              <div className="item-backdrop" aria-hidden="true" />
              <div className="item-content">
                <h3 className="item-title">
                  <span>{name}</span>
                  <ArrowUpRightIcon className="link-icon" />
                </h3>
                <p className="item-text">{description}</p>
                <ul className="pill-list" aria-label="Tipo de proyecto">
                  <li>
                    <span className="pill">{type}</span>
                  </li>
                </ul>
              </div>
              <img
                className="item-aside item-image item-image--cover"
                src={image}
                alt={`Captura de ${name}`}
                loading="lazy"
              />
              <button
                type="button"
                className="card-button"
                aria-label={`Abrir ${name}`}
                aria-haspopup="dialog"
                onClick={() => setActiveProject(project)}
              />
            </li>
          )
        })}
      </ul>

      {activeProject && <ProjectModal project={activeProject} onClose={closeModal} />}
    </Section>
  )
}

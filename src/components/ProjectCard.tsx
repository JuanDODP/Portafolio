import React from 'react'
import type { Project } from '../types/project'
import './ProjectCard.css'

interface ProjectCardProps {
  project: Project
}

/**
 * Tarjeta de proyecto con acento de color dinámico vía CSS custom property.
 * El hover aplica escala, borde y brillo usando `--card-accent`.
 */
const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const { title, description, techStack, imageUrl, accentColor } = project

  return (
    <article
      className="project-card"
      style={{ '--card-accent': accentColor } as React.CSSProperties}
      aria-label={title}
    >
      {/* ── Imagen / placeholder visual ─────────────────────────────────── */}
      <div className="project-card__media">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={`Captura de pantalla — ${title}`}
            className="project-card__image"
            loading="lazy"
          />
        ) : (
          <div className="project-card__placeholder" aria-hidden="true">
            <span className="project-card__placeholder-glow" />
          </div>
        )}

        {/* Acento superior — línea de color del proyecto */}
        <div className="project-card__top-accent" aria-hidden="true" />
      </div>

      {/* ── Contenido ───────────────────────────────────────────────────── */}
      <div className="project-card__body">
        <h2 className="project-card__title">{title}</h2>
        <p className="project-card__description">{description}</p>

        {/* Tech stack tags */}
        <ul className="project-card__tags" role="list" aria-label="Tecnologías">
          {techStack.map((tech) => (
            <li key={tech} className="project-card__tag">
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export default ProjectCard

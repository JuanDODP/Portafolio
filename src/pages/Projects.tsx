import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ProjectCard from '../components/ProjectCard'
import { PROJECTS } from '../data/projects'
import './Projects.css'

gsap.registerPlugin(useGSAP)

const Projects: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      /* Encabezado: fade-up secuencial */
      gsap.from(['.projects__eyebrow', '.projects__heading', '.projects__lead'], {
        opacity: 0,
        y: 30,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.12,
      })

      /* Tarjetas: cascada con stagger 0.15s */
      gsap.from('.project-card', {
        opacity: 0,
        y: 40,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.15,
        delay: 0.35,    /* leve delay para que el header termine primero */
      })
    },
    { scope: containerRef },
  )

  return (
    <div className="projects" ref={containerRef}>
      {/* ── Encabezado de sección ───────────────────────────────────────── */}
      <header className="projects__header">
        <span className="projects__eyebrow" aria-hidden="true">
          Portafolio · Trabajo seleccionado
        </span>
        <h1 className="projects__heading">Proyectos</h1>
        <p className="projects__lead">
          Sistemas y productos diseñados con precisión técnica
          y criterio de diseño de alto nivel.
        </p>
      </header>

      {/* ── Grid de proyectos ──────────────────────────────────────────── */}
      <section
        className="projects__grid-section"
        aria-label="Lista de proyectos"
      >
        <ul className="projects__grid" role="list">
          {PROJECTS.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default Projects

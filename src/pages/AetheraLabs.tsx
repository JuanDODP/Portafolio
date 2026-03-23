import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import LabFeatureCard from '../components/LabFeatureCard'
import { LABS } from '../data/labs'
import './AetheraLabs.css'

gsap.registerPlugin(useGSAP)

const AetheraLabs: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      // Entrada del encabezado — elementos en cascada
      tl.from(
        ['.labs__eyebrow', '.labs__heading', '.labs__lead', '.labs__divider'],
        {
          opacity: 0,
          y: 60,
          duration: 1,
          stagger: 0.1,
        },
      )

      // Revelación de la cuadrícula en stagger
      tl.from(
        '.lab-card',
        {
          opacity: 0,
          y: 40,
          duration: 0.7,
          stagger: 0.1,
        },
        '-=0.55',   // solapa con el final del header
      )
    },
    { scope: containerRef },
  )

  return (
    <div className="labs" ref={containerRef}>
      {/* Textura grid de fondo — tech aesthetic */}
      <div className="labs__grid-bg" aria-hidden="true" />

      {/* ── Encabezado ──────────────────────────────────────────────────── */}
      <header className="labs__header">
        <span className="labs__eyebrow">
          Aethera · Investigación & Desarrollo
        </span>

        <div className="labs__heading-group">
          <h1 className="labs__heading">
            <span className="labs__heading-line">Innovación</span>
            <span className="labs__heading-line labs__heading-line--accent">
              Labs.
            </span>
          </h1>
        </div>

        <p className="labs__lead">
          Exploramos las fronteras de la tecnología para construir
          el futuro. Seis áreas de investigación aplicada donde
          ciencia e ingeniería convergen.
        </p>

        <div className="labs__divider" aria-hidden="true">
          <span className="labs__divider-line" />
          <span className="labs__divider-count">06 áreas activas</span>
        </div>
      </header>

      {/* ── Grid de Labs ────────────────────────────────────────────────── */}
      <section
        className="labs__grid-section"
        aria-label="Áreas de investigación"
      >
        <ul className="labs__grid" role="list">
          {LABS.map((lab, index) => (
            <li key={lab.id}>
              <LabFeatureCard lab={lab} index={index} />
            </li>
          ))}
        </ul>
      </section>

      {/* ── Footer de la página ──────────────────────────────────────────── */}
      <footer className="labs__page-footer" aria-label="Contacto Labs">
        <p className="labs__page-footer-text">
          ¿Interesado en colaborar en alguna de estas áreas?
        </p>
        <a href="/contact" className="labs__page-footer-cta">
          Iniciar conversación →
        </a>
      </footer>
    </div>
  )
}

export default AetheraLabs

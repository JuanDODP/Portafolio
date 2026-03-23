import React, { useRef } from 'react'
import gsap from 'gsap'
import type { LabFeature } from '../types/lab'
import './LabFeatureCard.css'

interface LabFeatureCardProps {
  lab: LabFeature
  /** Índice posicional (0-5) — determina el gradiente único de la tarjeta. */
  index: number
}

/* ── Constantes de animación ──────────────────────────────────────────────── */

const BLUR_IDLE  = 'blur(16px) brightness(0.22) saturate(1.3)'
const BLUR_HOVER = 'blur(1px)  brightness(0.55) saturate(1.6)'
const SCALE_BG_IDLE  = 1.1   // escala extra para ocultar bordes de blur
const SCALE_BG_HOVER = 1.18  // amplía el bg al enfocar (sensación de zoom)
const EASE_ENTER = 'power2.out'
const EASE_LEAVE = 'power2.inOut'
const DURATION   = 0.55

/**
 * LabFeatureCard — tarjeta con microinteracción de desenfoque/enfoque.
 *
 * En idle:    fondo con blur intenso + oscuridad → solo se percibe el color.
 * En hover:   GSAP retira el blur y magnifica el fondo, la tarjeta escala
 *             1.02 y el contenido de texto sube 8px.
 */
const LabFeatureCard: React.FC<LabFeatureCardProps> = ({ lab, index }) => {
  const cardRef    = useRef<HTMLElement>(null)
  const bgRef      = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  const { number, title, description, tags } = lab

  /* ── Hover: entrada ──────────────────────────────────────────────────────── */
  const handleMouseEnter = (): void => {
    // Desenmascarar el fondo — blur → enfocado, zoom in
    gsap.to(bgRef.current, {
      filter: BLUR_HOVER,
      scale: SCALE_BG_HOVER,
      duration: DURATION,
      ease: EASE_ENTER,
    })

    // Escalar la tarjeta completa
    gsap.to(cardRef.current, {
      scale: 1.02,
      boxShadow:
        '0 0 0 1px rgba(170, 255, 0, 0.28), 0 32px 72px rgba(0, 0, 0, 0.65)',
      duration: DURATION,
      ease: EASE_ENTER,
    })

    // Mover el texto sutilmente hacia arriba
    gsap.to(contentRef.current, {
      y: -8,
      duration: DURATION,
      ease: EASE_ENTER,
    })
  }

  /* ── Hover: salida ───────────────────────────────────────────────────────── */
  const handleMouseLeave = (): void => {
    gsap.to(bgRef.current, {
      filter: BLUR_IDLE,
      scale: SCALE_BG_IDLE,
      duration: DURATION,
      ease: EASE_LEAVE,
    })

    gsap.to(cardRef.current, {
      scale: 1,
      boxShadow: '0 0 0 1px rgba(255, 255, 255, 0.05), 0 0px 0px rgba(0,0,0,0)',
      duration: DURATION,
      ease: EASE_LEAVE,
    })

    gsap.to(contentRef.current, {
      y: 0,
      duration: DURATION,
      ease: EASE_LEAVE,
    })
  }

  return (
    <article
      ref={cardRef}
      className={`lab-card lab-card--${index}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-label={title}
    >
      {/* ── Fondo visual desenfocado ─────────────────────────────────────── */}
      {/*
       * Inicia con BLUR_IDLE (via CSS initial). GSAP lo transiciona en hover.
       * scale(1.1) previene que los bordes del blur se hagan visibles.
       */}
      <div ref={bgRef} className="lab-card__bg" aria-hidden="true" />

      {/* Overlay oscuro para legibilidad del texto */}
      <div className="lab-card__overlay" aria-hidden="true" />

      {/* ── Contenido ────────────────────────────────────────────────────── */}
      <div ref={contentRef} className="lab-card__content">
        <span className="lab-card__number" aria-hidden="true">
          {number}
        </span>

        <div className="lab-card__body">
          <h2 className="lab-card__title">{title}</h2>
          <p className="lab-card__description">{description}</p>
        </div>

        <ul className="lab-card__tags" role="list" aria-label="Tecnologías">
          {tags.map((tag) => (
            <li key={tag} className="lab-card__tag">
              {tag}
            </li>
          ))}
        </ul>

        <span className="lab-card__cta" aria-hidden="true">
          Explorar área →
        </span>
      </div>
    </article>
  )
}

export default LabFeatureCard

import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import './Home.css'

gsap.registerPlugin(useGSAP)

const Home: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      gsap.from(['.hero__title', '.hero__subtitle'], {
        opacity: 0,
        y: 50,
        duration: 1.2,
        ease: 'power3.out',
        stagger: 0.2,
      })

      gsap.from('.hero__eyebrow', {
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        delay: 0.1,
      })

      gsap.from('.hero__scroll', {
        opacity: 0,
        duration: 0.9,
        ease: 'power2.out',
        delay: 1.4,
      })
    },
    { scope: containerRef },
  )

  return (
    <div className="home" ref={containerRef}>
      {/* Textura grain — muy sutil para fondo claro */}
      <div className="home__grain" aria-hidden="true" />

      {/* Resplandor ambiental centrado */}
      <div className="home__glow" aria-hidden="true" />

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__content">
          {/* Eyebrow label */}
          <span className="hero__eyebrow" aria-hidden="true">
            Aethera Studio · Est. 2025
          </span>

          {/* Titular principal */}
          <h1 className="hero__title" id="hero-title">
            We craft digital
            <br />
            <em className="hero__title-accent">experiences.</em>
          </h1>

          {/* Subtítulo */}
          <p className="hero__subtitle">
            Diseño e ingeniería de alto nivel para marcas
            <br className="hero__subtitle-break" />
            que buscan lo extraordinario.
          </p>
        </div>
      </section>

      {/* Indicador de scroll */}
      <footer className="hero__scroll" aria-label="Continúa navegando">
        <span className="hero__scroll-line" aria-hidden="true" />
        <span className="hero__scroll-label">Scroll</span>
      </footer>
    </div>
  )
}

export default Home

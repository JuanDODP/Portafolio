import React, { useRef } from 'react'
import { Link, useRouteError, isRouteErrorResponse } from 'react-router'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import './NotFound.css'

gsap.registerPlugin(useGSAP)

const getErrorMessage = (error: unknown): string => {
  if (isRouteErrorResponse(error)) return error.statusText
  if (error instanceof Error) return error.message
  return 'Algo salió mal'
}

const NotFound: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const error = useRouteError()

  useGSAP(
    () => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.nf__code',    { opacity: 0, y: 40, duration: 1.2 })
        .from('.nf__title',   { opacity: 0, y: 24, duration: 0.9 }, '-=0.7')
        .from('.nf__desc',    { opacity: 0, y: 16, duration: 0.8 }, '-=0.6')
        .from('.nf__back',    { opacity: 0, y: 12, duration: 0.7 }, '-=0.5')
    },
    { scope: containerRef },
  )

  return (
    <div className="nf" ref={containerRef}>
      <div className="nf__grain" aria-hidden="true" />

      <section className="nf__content">
        <span className="nf__code" aria-hidden="true">404</span>

        <div className="nf__rule" />

        <h1 className="nf__title">Página no encontrada</h1>

        <p className="nf__desc">
          {getErrorMessage(error)}
        </p>

        <Link to="/" className="nf__back">
          <span className="nf__back-arrow" aria-hidden="true">←</span>
          Volver al inicio
        </Link>
      </section>
    </div>
  )
}

export default NotFound

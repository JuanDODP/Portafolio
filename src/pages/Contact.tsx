import React, { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import './Contact.css'

gsap.registerPlugin(useGSAP)

// ── Types ──────────────────────────────────────────────────────────────────────

interface ContactFormState {
  name: string
  email: string
  message: string
}

// ── Constants ──────────────────────────────────────────────────────────────────

const ACCENT_COLOR = '#00D4FF'
const LABEL_DEFAULT_COLOR = 'rgba(17, 24, 39, 0.44)'
const LABEL_FILLED_COLOR = 'rgba(17, 24, 39, 0.36)'

// ── Pure animation helpers (sin dependencia de React) ─────────────────────────

/**
 * Anima label + línea al hacer focus.
 * El label sube (y: -24), reduce escala y adopta el color de acento.
 * La línea se revela con scaleX de izquierda a derecha.
 */
const animateFocus = (
  label: HTMLLabelElement | null,
  line: HTMLSpanElement | null,
): void => {
  if (label) {
    gsap.to(label, {
      y: -24,
      scale: 0.78,
      color: ACCENT_COLOR,
      duration: 0.3,
      ease: 'power2.out',
    })
  }
  if (line) {
    gsap.to(line, {
      scaleX: 1,
      duration: 0.3,
      ease: 'power2.out',
    })
  }
}

/**
 * Anima label + línea al hacer blur.
 * Si el campo tiene valor, el label permanece arriba pero en gris.
 * Si está vacío, vuelve a su posición original.
 */
const animateBlur = (
  label: HTMLLabelElement | null,
  line: HTMLSpanElement | null,
  hasValue: boolean,
): void => {
  if (label) {
    gsap.to(label, {
      y: hasValue ? -24 : 0,
      scale: hasValue ? 0.78 : 1,
      color: hasValue ? LABEL_FILLED_COLOR : LABEL_DEFAULT_COLOR,
      duration: 0.3,
      ease: 'power2.out',
    })
  }
  if (line) {
    gsap.to(line, {
      scaleX: 0,
      duration: 0.25,
      ease: 'power2.in',
    })
  }
}

// ── Component ──────────────────────────────────────────────────────────────────

const Contact: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const submitRef = useRef<HTMLButtonElement>(null)

  // Label refs — uno por campo
  const nameLabelRef = useRef<HTMLLabelElement>(null)
  const emailLabelRef = useRef<HTMLLabelElement>(null)
  const messageLabelRef = useRef<HTMLLabelElement>(null)

  // Línea de acento refs — una por campo
  const nameLineRef = useRef<HTMLSpanElement>(null)
  const emailLineRef = useRef<HTMLSpanElement>(null)
  const messageLineRef = useRef<HTMLSpanElement>(null)

  const [form, setForm] = useState<ContactFormState>({
    name: '',
    email: '',
    message: '',
  })

  // ── Entrada en escena ───────────────────────────────────────────────────────

  useGSAP(
    () => {
      const tl = gsap.timeline()

      // Columna de info — aparece primero
      tl.from('.contact__info', {
        opacity: 0,
        y: 30,
        duration: 0.9,
        ease: 'power3.out',
      })

      // Campos y botón — stagger en cascada
      tl.from(
        '.contact__field, .contact__submit',
        {
          opacity: 0,
          y: 20,
          duration: 0.5,
          ease: 'power2.out',
          stagger: 0.1,
        },
        '-=0.5',
      )
    },
    { scope: containerRef },
  )

  // ── Handlers de formulario ──────────────────────────────────────────────────

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ): void => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault()
    // TODO: integrar con servicio de email / backend
    console.log('Formulario enviado:', form)
  }

  // ── Hover del botón de envío ────────────────────────────────────────────────

  const handleBtnEnter = (): void => {
    gsap.to(submitRef.current, {
      backgroundColor: ACCENT_COLOR,
      color: '#080809',
      scale: 1.03,
      duration: 0.35,
      ease: 'power2.out',
    })
  }

  const handleBtnLeave = (): void => {
    gsap.to(submitRef.current, {
      backgroundColor: 'transparent',
      color: '#111827',
      scale: 1,
      duration: 0.35,
      ease: 'power2.out',
    })
  }

  // ── Render ──────────────────────────────────────────────────────────────────

  return (
    <div className="contact" ref={containerRef}>
      <div className="contact__inner">

        {/* ── Columna izquierda: info ──────────────────────────────────────── */}
        <aside
          className="contact__info"
          aria-label="Información de contacto"
        >
          {/* Línea vertical sutil — acento visual */}
          <div className="contact__info-line" aria-hidden="true" />

          <div className="contact__info-body">
            <h1 className="contact__heading">Hablemos.</h1>

            <p className="contact__lead">
              Cuéntanos tu proyecto. Estamos listos para construir
              algo extraordinario contigo.
            </p>

            <a
              href="mailto:hello@aethera.studio"
              className="contact__email"
              aria-label="Enviar correo a Aethera Studio"
            >
              hello@aethera.studio
            </a>
          </div>
        </aside>

        {/* ── Columna derecha: formulario ──────────────────────────────────── */}
        <section
          className="contact__form-section"
          aria-label="Formulario de contacto"
        >
          <form
            className="contact__form"
            onSubmit={handleSubmit}
            noValidate
          >
            {/* Campo: Nombre */}
            <div className="contact__field">
              <label
                ref={nameLabelRef}
                htmlFor="contact-name"
                className="contact__label"
              >
                Nombre
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                className="contact__input"
                value={form.name}
                onChange={handleChange}
                onFocus={() =>
                  animateFocus(nameLabelRef.current, nameLineRef.current)
                }
                onBlur={() =>
                  animateBlur(
                    nameLabelRef.current,
                    nameLineRef.current,
                    form.name.trim().length > 0,
                  )
                }
                autoComplete="name"
                required
              />
              <span
                ref={nameLineRef}
                className="contact__field-line"
                aria-hidden="true"
              />
            </div>

            {/* Campo: Email */}
            <div className="contact__field">
              <label
                ref={emailLabelRef}
                htmlFor="contact-email"
                className="contact__label"
              >
                Correo electrónico
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                className="contact__input"
                value={form.email}
                onChange={handleChange}
                onFocus={() =>
                  animateFocus(emailLabelRef.current, emailLineRef.current)
                }
                onBlur={() =>
                  animateBlur(
                    emailLabelRef.current,
                    emailLineRef.current,
                    form.email.trim().length > 0,
                  )
                }
                autoComplete="email"
                required
              />
              <span
                ref={emailLineRef}
                className="contact__field-line"
                aria-hidden="true"
              />
            </div>

            {/* Campo: Mensaje */}
            <div className="contact__field contact__field--textarea">
              <label
                ref={messageLabelRef}
                htmlFor="contact-message"
                className="contact__label"
              >
                Mensaje
              </label>
              <textarea
                id="contact-message"
                name="message"
                className="contact__input contact__textarea"
                value={form.message}
                onChange={handleChange}
                onFocus={() =>
                  animateFocus(messageLabelRef.current, messageLineRef.current)
                }
                onBlur={() =>
                  animateBlur(
                    messageLabelRef.current,
                    messageLineRef.current,
                    form.message.trim().length > 0,
                  )
                }
                rows={5}
                required
              />
              <span
                ref={messageLineRef}
                className="contact__field-line"
                aria-hidden="true"
              />
            </div>

            {/* Botón de envío */}
            <button
              ref={submitRef}
              type="submit"
              className="contact__submit"
              onMouseEnter={handleBtnEnter}
              onMouseLeave={handleBtnLeave}
            >
              Enviar mensaje
            </button>
          </form>
        </section>

      </div>
    </div>
  )
}

export default Contact

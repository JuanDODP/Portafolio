import { useState, useEffect } from 'react'

/**
 * Devuelve `true` cuando el scroll supera el umbral dado (por defecto 48px).
 * Útil para cambiar la apariencia del Navbar al hacer scroll.
 */
const useScrolled = (threshold = 48): boolean => {
  const [scrolled, setScrolled] = useState<boolean>(false)

  useEffect(() => {
    const handler = (): void => {
      setScrolled(window.scrollY > threshold)
    }

    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [threshold])

  return scrolled
}

export default useScrolled

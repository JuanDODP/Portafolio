import type { ReactNode } from 'react'

/**
 * Prop base para componentes que aceptan children.
 * Extiende esta interfaz en componentes que necesiten props adicionales.
 */
export interface BaseProps {
  children?: ReactNode
}

/**
 * Props para componentes que admiten un className externo.
 */
export interface ClassableProps extends BaseProps {
  className?: string
}

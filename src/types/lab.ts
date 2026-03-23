/**
 * Modelo de datos para un área de Aethera Labs.
 */
export interface LabFeature {
  /** Slug único para usar como key. */
  id: string
  /** Número editorial con padding, ej. "01". */
  number: string
  /** Nombre del área de investigación. */
  title: string
  /** Descripción breve del área. */
  description: string
  /** Etiquetas de tecnologías o sub-disciplinas. */
  tags: string[]
}

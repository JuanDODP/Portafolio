/**
 * Modelo de datos de un proyecto del portafolio.
 */
export interface Project {
  /** Identificador único (slug). */
  id: string
  /** Nombre del proyecto. */
  title: string
  /** Descripción breve del producto o sistema. */
  description: string
  /** Tecnologías principales utilizadas. */
  techStack: string[]
  /** URL de la imagen de portada (puede ser vacío en datos de prueba). */
  imageUrl: string
  /** Color de acento específico del proyecto (hex, hsl, etc.). */
  accentColor: string
}

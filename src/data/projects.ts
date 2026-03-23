import type { Project } from '../types/project'

/**
 * Datos de prueba del portafolio.
 * Reemplaza `imageUrl` con rutas reales en producción.
 */
export const PROJECTS: Project[] = [
  {
    id: 'pos-restaurant',
    title: 'Sistema POS Restaurante',
    description:
      'Plataforma integral de punto de venta para restaurantes con gestión de mesas, comandas en tiempo real y analítica de ventas.',
    techStack: ['React', 'NestJS', 'SQL Server'],
    imageUrl: '',
    accentColor: '#00D4FF', // Cian vibrante
  },
  {
    id: 'gym-ai',
    title: 'GymAI — Gestión de Gimnasios',
    description:
      'App móvil que usa inteligencia artificial para generar rutinas personalizadas, monitorear progreso y optimizar la adherencia.',
    techStack: ['React Native', 'Python', 'TensorFlow'],
    imageUrl: '',
    accentColor: '#FF6B35', // Naranja neón
  },
  {
    id: 'eduia',
    title: 'EDUIA — Gestión Educativa',
    description:
      'Sistema académico con modelos predictivos para alertas tempranas de deserción y bajo rendimiento estudiantil.',
    techStack: ['Next.js', 'Node.js', 'PostgreSQL'],
    imageUrl: '',
    accentColor: '#2979FF', // Azul eléctrico
  },
  {
    id: 'corporate-assign',
    title: 'Asignación de Proyectos Corporativos',
    description:
      'Herramienta interna para asignación inteligente de equipos a proyectos según skills, carga de trabajo y disponibilidad.',
    techStack: ['Angular', 'NestJS', 'MongoDB'],
    imageUrl: '',
    accentColor: '#5C6BC0', // Índigo
  },
]

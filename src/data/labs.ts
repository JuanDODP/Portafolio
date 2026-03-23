import type { LabFeature } from '../types/lab'

/**
 * Las 6 áreas de investigación de Aethera Labs.
 * El índice posicional (0-5) determina el tema visual de cada tarjeta
 * a través de la clase CSS `.lab-card--{index}`.
 */
export const LABS: LabFeature[] = [
  {
    id: 'ai-ml',
    number: '01',
    title: 'Inteligencia Artificial',
    description:
      'Modelos de lenguaje, visión por computadora y sistemas de decisión autónoma aplicados a productos reales.',
    tags: ['LLMs', 'Computer Vision', 'ML Ops'],
  },
  {
    id: 'data-arch',
    number: '02',
    title: 'Arquitectura de Datos',
    description:
      'Pipelines de datos en tiempo real, data warehousing moderno y estrategias de observabilidad a escala.',
    tags: ['Streaming', 'dbt', 'Snowflake'],
  },
  {
    id: 'cloud-devops',
    number: '03',
    title: 'Cloud & DevOps',
    description:
      'Infraestructura como código, orquestación de contenedores y cultura de entrega continua de alta velocidad.',
    tags: ['Kubernetes', 'Terraform', 'GitOps'],
  },
  {
    id: 'quantum',
    number: '04',
    title: 'Computación Cuántica',
    description:
      'Investigación aplicada en algoritmos cuánticos y su intersección con problemas de optimización empresarial.',
    tags: ['Qubits', 'Qiskit', 'Research'],
  },
  {
    id: 'interfaces',
    number: '05',
    title: 'Interfaces del Futuro',
    description:
      'Diseño de experiencias para computación espacial, realidad aumentada y nuevos paradigmas de interacción humano-máquina.',
    tags: ['AR/VR', 'Spatial', 'HCI'],
  },
  {
    id: 'security-web3',
    number: '06',
    title: 'Seguridad & Web3',
    description:
      'Arquitecturas zero-trust, auditoría de contratos inteligentes y desarrollo de aplicaciones descentralizadas.',
    tags: ['Zero-Trust', 'DeFi', 'Blockchain'],
  },
]

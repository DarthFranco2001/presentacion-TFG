import type { ComponentType } from 'react'
import Portada from './Portada'
import Modalidades from './Modalidades'

export type Diapositiva = {
  id: string
  pasos: number // Número de estados visibles, incluido el inicial.
  componente: ComponentType<{ paso: number }>
}

export const diapositivas = [
  { id: 'portada', pasos: 1, componente: Portada },
  { id: 'modalidades', pasos: 1, componente: Modalidades },
] satisfies Diapositiva[]

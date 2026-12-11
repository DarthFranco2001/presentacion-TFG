import type { ComponentType } from 'react'
import Portada from './Portada'
import Modalidades from './Modalidades'
import Diagrama from './Diagrama'

export type Diapositiva = {
  id: string
  pasos: number // Número de estados visibles, incluido el inicial.
  componente: ComponentType<{ paso: number }>
}

export const diapositivas = [
  { id: 'portada', pasos: 1, componente: Portada },
  { id: 'modalidades', pasos: 1, componente: Modalidades },
  { id: 'diagrama', pasos: 1, componente: Diagrama },
] satisfies Diapositiva[]

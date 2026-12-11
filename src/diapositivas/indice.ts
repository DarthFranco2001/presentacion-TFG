import type { ComponentType } from 'react'
import Portada from './Portada'

export type Diapositiva = {
  id: string
  pasos: number // Número de estados visibles, incluido el inicial.
  componente: ComponentType<{ paso: number }>
}

export const diapositivas = [
  { id: 'portada', pasos: 1, componente: Portada },
] satisfies Diapositiva[]

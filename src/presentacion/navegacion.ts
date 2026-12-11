type Posicion = { indice: number; paso: number }

export function mover(
  actual: Posicion,
  direccion: 1 | -1,
  diapositivas: readonly { pasos: number }[],
): Posicion {
  const { indice, paso } = actual
  const destino = paso + direccion
  if (destino >= 0 && destino < diapositivas[indice].pasos)
    return { indice, paso: destino }

  const siguiente = indice + direccion
  if (!diapositivas[siguiente]) return actual
  return { indice: siguiente, paso: direccion === 1 ? 0 : diapositivas[siguiente].pasos - 1 }
}

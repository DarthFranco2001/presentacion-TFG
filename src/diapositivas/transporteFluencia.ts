import corte from './corte-fluencia.json'

export const ancho = 128
export const alto = 80
export const numeroPaquetes = 1400
export type Punto = { x: number; z: number; peso: number }

const tejidos = new Uint8Array(ancho * alto)
for (const [z, inicio, fin, material] of corte.regiones) {
  tejidos.fill(material, z * ancho + inicio, z * ancho + fin)
}

// Transporte ilustrativo en el plano x-z: paso en vóxeles, coeficientes en m⁻¹.
export function trayecto(indice: number): Punto[] {
  let semilla = Math.imul(indice + 38, 2654435761) >>> 0
  function azar() {
    semilla = (Math.imul(1664525, semilla) + 1013904223) >>> 0
    return semilla / 4294967296
  }
  let x = indice === 0 ? 64 : 3 + azar() * (ancho - 6)
  let z = 0, peso = 1, angulo = 0
  const ruta = [{ x, z, peso }]
  for (let i = 0; i < 8000; i++) {
    const medio = corte.materiales[tejidos[Math.floor(z) * ancho + Math.floor(x)]]
    const dx = Math.sin(angulo), dz = Math.cos(angulo)
    const hastaBorde = (pos: number, dir: number, limite: number) =>
      dir > 0 ? (limite - pos) / dir : dir < 0 ? -pos / dir : Infinity
    const borde = Math.min(hastaBorde(x, dx, ancho), hastaBorde(z, dz, alto))
    const paso = Math.min(.8, borde)
    const metros = paso * corte.voxelMetros
    x += dx * paso
    z += dz * paso
    peso *= Math.exp(-medio.absorcion * metros)
    ruta.push({ x, z, peso })
    if (borde <= .8 || peso < .001) break
    if (azar() < -Math.expm1(-medio.dispersionReducida * metros)) angulo += (2 * azar() - 1) * Math.PI
  }
  return ruta
}

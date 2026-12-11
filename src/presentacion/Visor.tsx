import { useCallback, useEffect, useRef, useState } from 'react'
import type { Diapositiva } from '../diapositivas/indice'
import { mover } from './navegacion'
import Icono from './Icono'
import './visor.css'

const temas = {
  oscuro: { siguiente: 'claro', accion: 'Usar tema claro', icono: 'sol' },
  claro: { siguiente: 'daltonismo', accion: 'Usar tema para daltonismo', icono: 'contraste' },
  daltonismo: { siguiente: 'oscuro', accion: 'Usar tema oscuro', icono: 'luna' },
} as const

export default function Visor({ diapositivas }: { diapositivas: readonly Diapositiva[] }) {
  const marco = useRef<HTMLElement>(null)
  const [posicion, situar] = useState({ indice: 0, paso: 0 })
  const [tema, cambiarTema] = useState<keyof typeof temas>('oscuro')
  const [completa, marcarCompleta] = useState(false)
  const [barraOculta, ocultarBarra] = useState(false)
  const [aviso, avisar] = useState('')
  const navegar = useCallback((direccion: 1 | -1) => {
    situar(actual => mover(actual, direccion, diapositivas))
  }, [diapositivas])

  const alternarPantalla = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await marco.current?.requestFullscreen()
      avisar('')
    } catch {
      avisar('El navegador no permite activar la pantalla completa.')
    }
  }, [])

  useEffect(() => {
    const sincronizar = () => marcarCompleta(document.fullscreenElement === marco.current)
    const teclado = (evento: KeyboardEvent) => {
      if (evento.defaultPrevented || evento.altKey || evento.ctrlKey || evento.metaKey || evento.shiftKey) return
      const foco = evento.target
      if (foco instanceof Element && foco.closest('input, textarea, select, [contenteditable=true], [role=slider]')) return
      if (evento.key === ' ' && foco instanceof Element && foco.closest('button, a[href]')) return
      if (!['ArrowRight', 'ArrowLeft', ' ', 'f', 'F'].includes(evento.key)) return
      evento.preventDefault()
      if (evento.repeat) return
      if (evento.key.toLowerCase() === 'f') void alternarPantalla()
      else navegar(evento.key === 'ArrowLeft' ? -1 : 1)
    }
    document.addEventListener('keydown', teclado)
    document.addEventListener('fullscreenchange', sincronizar)
    return () => {
      document.removeEventListener('keydown', teclado)
      document.removeEventListener('fullscreenchange', sincronizar)
    }
  }, [alternarPantalla, navegar])

  useEffect(() => {
    const visor = marco.current
    if (!completa || !visor) return
    let temporizador: number
    const mostrar = () => {
      ocultarBarra(false)
      window.clearTimeout(temporizador)
      temporizador = window.setTimeout(() => ocultarBarra(true), 3000)
    }
    const detectarBorde = (evento: PointerEvent) => {
      const barra = visor.querySelector('nav')
      if (barra && evento.clientY >= barra.getBoundingClientRect().top - 12) mostrar()
    }
    const detectarTab = (evento: KeyboardEvent) => {
      if (evento.key === 'Tab') mostrar()
    }
    mostrar()
    document.addEventListener('keydown', detectarTab)
    visor.addEventListener('pointermove', detectarBorde)
    visor.addEventListener('pointerdown', detectarBorde)
    return () => {
      window.clearTimeout(temporizador)
      document.removeEventListener('keydown', detectarTab)
      visor.removeEventListener('pointermove', detectarBorde)
      visor.removeEventListener('pointerdown', detectarBorde)
    }
  }, [completa])

  const { indice, paso } = posicion
  const { componente: Contenido, id, pasos } = diapositivas[indice]
  const mostrarFlechas = diapositivas.length > 1 || pasos > 1
  const controlTema = temas[tema]
  const accionPantalla = completa ? 'Salir de pantalla completa' : 'Pantalla completa'
  return (
    <main className="visor" data-tema={tema} ref={marco}>
      <div className="lienzo">
        <Contenido key={id} paso={paso} />
        <nav className="controles" data-oculta={completa && barraOculta} aria-label="Controles de presentación">
          {diapositivas.length > 1 && (
            <span className="posicion" aria-live="polite">
              <span className="solo-lector">Diapositiva </span>{indice + 1} / {diapositivas.length}
            </span>
          )}
          {mostrarFlechas && (
            <div className="grupo">
              <button aria-label="Retroceder" title="Retroceder" disabled={indice === 0 && paso === 0} onClick={() => navegar(-1)}>
                <Icono nombre="anterior" />
              </button>
              <button aria-label="Avanzar" title="Avanzar" disabled={indice === diapositivas.length - 1 && paso === pasos - 1} onClick={() => navegar(1)}>
                <Icono nombre="siguiente" />
              </button>
            </div>
          )}
          <div className="grupo">
            <button aria-label={controlTema.accion} title={controlTema.accion} onClick={() => cambiarTema(actual => temas[actual].siguiente)}>
              <Icono nombre={controlTema.icono} />
            </button>
            <button aria-label={accionPantalla} title={accionPantalla} onClick={alternarPantalla}>
              <Icono nombre={completa ? 'reducir' : 'ampliar'} />
            </button>
          </div>
        </nav>
        {aviso && <p className="aviso" role="alert">{aviso}</p>}
      </div>
    </main>
  )
}

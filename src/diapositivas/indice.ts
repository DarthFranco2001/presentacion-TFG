import type { ComponentType } from 'react'
import Portada from './Portada'
import ImagenesBiomedicas from './ImagenesBiomedicas'
import Modalidades from './Modalidades'
import Preguntas, { PreguntasUso } from './Preguntas'
import EfectoFotoacustico from './EfectoFotoacustico'
import Disposicion from './Disposicion'
import ExperimentoMental from './ExperimentoMental'
import Equilibrio from './Equilibrio'
import TomografiaFotoacustica from './TomografiaFotoacustica'

import ArregloTransductores from './ArregloTransductores'
import Reconstruccion from './Reconstruccion'
import EcuacionPresionInicial from './EcuacionPresionInicial'
import FormulaPresionInicial from './FormulaPresionInicial'

import Gruneisen from './Gruneisen'
import EspectrosAbsorcion from './EspectrosAbsorcion'

import Fluencia, { pasosFluencia } from './Fluencia'

import PresionInicial from './PresionInicial'
import VasosPalmares from './VasosPalmares'
import Cuantificacion from './Cuantificacion'
import SpectralUnmixing from './SpectralUnmixing'
import SpectralColoring from './SpectralColoring'
import PreguntaDeteccion from './PreguntaDeteccion'
import AplicacionContraste from './AplicacionContraste'
import Ganglios from './Ganglios'
import MetodoDumani from './MetodoDumani'
import PropuestaInicial from './PropuestaInicial'
import ProductoDirectoInverso from './ProductoDirectoInverso'
import MontajeExperimental from './MontajeExperimental'
import OperacionAlgebraica from './OperacionAlgebraica'
import AntecedentesDeteccion from './AntecedentesDeteccion'
import EjemplosDeteccion from './EjemplosDeteccion'
import PreguntaInvestigacion from './PreguntaInvestigacion'
import EjemploGuia from './EjemploGuia'
import ModeloDiscreto from './ModeloDiscreto'
import Voxeles from './Voxeles'
import HipotesisModelo from './HipotesisModelo'
import FactorizacionHadamard from './FactorizacionHadamard'
import ColisionLocal from './ColisionLocal'
import ProblemaDeteccion from './ProblemaDeteccion'
import Observaciones from './Observaciones'
import FormulacionDeteccion from './FormulacionDeteccion'
import Fibras from './Fibras'
import CriterioFibras from './CriterioFibras'
import IdentificabilidadParametrosLibres from './IdentificabilidadParametrosLibres'
import { SumaLibre, RestaLibre, ProductoLibre, CocienteLibre, CocienteFijo } from './CondicionesLibres'
import FibrasOperaciones from './FibrasOperaciones'
import HerenciaColisiones from './HerenciaColisiones'
import RespuestaConcentracion from './RespuestaConcentracion'
import CriticaResta from './CriticaResta'
import LimiteCociente from './LimiteCociente'
import CriticaCociente from './CriticaCociente'
import VariacionFluencia from './VariacionFluencia'
import OscilacionFondo from './OscilacionFondo'
import MargenesSeparacion from './MargenesSeparacion'
import DependenciaConcentracion from './DependenciaConcentracion'
import IdentificabilidadOperaciones from './IdentificabilidadOperaciones'
import ParametrosLibres from './ParametrosLibres'
import ClasificacionEspectral from './ClasificacionEspectral'
import CriterioConico from './CriterioConico'
import EspacioGenerado from './EspacioGenerado'
import ConoFondos from './ConoFondos'
import GeometriaEspectral from './GeometriaEspectral'
import IdentificabilidadPar from './IdentificabilidadPar'
import { DireccionFluencia } from './PlanoEspectral'
import IgualdadCondicionesFisicas from './IgualdadCondicionesFisicas'
import Instancias from './Instancias'
import DeteccionBinaria from './DeteccionBinaria'
import CriterioDisjuncion from './CriterioDisjuncion'
import PortadaRepresentacionPar from './PortadaRepresentacionPar'
import { RepresentacionPar, ColisionParticular, ResultadoCombinacion } from './RepresentacionPar'

import { createElement, lazy } from 'react'
import { PortadaReferencias, Referencias } from './Referencias'
import { claves } from './fuentes'

export type Diapositiva = {
  id: string
  pasos: number // Número de estados visibles, incluido el inicial.
  componente: ComponentType<{ paso: number }>
}

function simulacion(nombre: keyof typeof import('./simulacion/diapositivas')) {
  return lazy<Diapositiva['componente']>(async () => ({
    default: (await import('./simulacion/diapositivas'))[nombre],
  }))
}

const porPagina = 5
const bibliografia = Array.from({ length: Math.ceil(claves.length / porPagina) }, (_, pagina) => {
  const inicio = pagina * porPagina
  const fuentes = claves.slice(inicio, inicio + porPagina)
  return {
    id: 'referencias-' + (pagina + 1),
    pasos: 1,
    componente: () => createElement(Referencias, { fuentes }),
  }
})

export const diapositivas = [
  { id: 'portada', pasos: 1, componente: Portada },
  { id: 'imagenes-biomedicas', pasos: 1, componente: ImagenesBiomedicas },
  { id: 'modalidades', pasos: 1, componente: Modalidades },
  { id: 'preguntas', pasos: 1, componente: Preguntas },
  { id: 'efecto-fotoacustico', pasos: 1, componente: EfectoFotoacustico },
  { id: 'disposicion', pasos: 5, componente: Disposicion },
  { id: 'experimento-mental', pasos: 1, componente: ExperimentoMental },
  { id: 'equilibrio', pasos: 8, componente: Equilibrio },
  { id: 'tomografia-fotoacustica', pasos: 1, componente: TomografiaFotoacustica },
  { id: 'arreglo-transductores', pasos: 1, componente: ArregloTransductores },
  { id: 'reconstruccion', pasos: 2, componente: Reconstruccion },
  { id: 'ecuacion-presion-inicial', pasos: 1, componente: EcuacionPresionInicial },
  { id: 'formula-presion-inicial', pasos: 1, componente: FormulaPresionInicial },
  { id: 'gruneisen', pasos: 1, componente: Gruneisen },
  { id: 'espectros-absorcion', pasos: 3, componente: EspectrosAbsorcion },
  { id: 'fluencia', pasos: pasosFluencia, componente: Fluencia },
  { id: 'presion-inicial', pasos: 1, componente: PresionInicial },
  { id: 'preguntas-uso', pasos: 1, componente: PreguntasUso },
  { id: 'vasos-palmares', pasos: 1, componente: VasosPalmares },
  { id: 'cuantificacion', pasos: 1, componente: Cuantificacion },
  { id: 'spectral-unmixing', pasos: 1, componente: SpectralUnmixing },
  { id: 'spectral-coloring', pasos: 4, componente: SpectralColoring },
  { id: 'pregunta-deteccion', pasos: 1, componente: PreguntaDeteccion },
  { id: 'aplicacion-contraste', pasos: 1, componente: AplicacionContraste },
  { id: 'ganglios', pasos: 5, componente: Ganglios },
  { id: 'metodo-dumani', pasos: 4, componente: MetodoDumani },
  { id: 'propuesta-inicial', pasos: 1, componente: PropuestaInicial },
  { id: 'producto-directo-inverso', pasos: 1, componente: ProductoDirectoInverso },
  { id: 'montaje-experimental', pasos: 1, componente: MontajeExperimental },
  { id: 'operacion-algebraica', pasos: 2, componente: OperacionAlgebraica },
  { id: 'antecedentes-deteccion', pasos: 1, componente: AntecedentesDeteccion },
  { id: 'ejemplos-deteccion', pasos: 1, componente: EjemplosDeteccion },
  { id: 'pregunta-investigacion', pasos: 1, componente: PreguntaInvestigacion },
  { id: 'ejemplo-guia', pasos: 2, componente: EjemploGuia },
  { id: 'modelo-discreto', pasos: 1, componente: ModeloDiscreto },
  { id: 'voxeles', pasos: 6, componente: Voxeles },
  { id: 'hipotesis-modelo', pasos: 1, componente: HipotesisModelo },
  { id: 'factorizacion-hadamard', pasos: 1, componente: FactorizacionHadamard },
  { id: 'problema-deteccion', pasos: 1, componente: ProblemaDeteccion },
  { id: 'colision-local', pasos: 4, componente: ColisionLocal },
  { id: 'observaciones', pasos: 5, componente: Observaciones },
  { id: 'formulacion-deteccion', pasos: 5, componente: FormulacionDeteccion },
  { id: 'fibras', pasos: 4, componente: Fibras },
  { id: 'criterio-fibras', pasos: 1, componente: CriterioFibras },
  { id: 'identificabilidad-par', pasos: 1, componente: IdentificabilidadPar },
  { id: 'instancias', pasos: 5, componente: Instancias },
  { id: 'deteccion-binaria', pasos: 4, componente: DeteccionBinaria },
  { id: 'criterio-disjuncion', pasos: 1, componente: CriterioDisjuncion },
  { id: 'portada-representacion-par', pasos: 1, componente: PortadaRepresentacionPar },
  { id: 'firmas-espectrales', pasos: 3, componente: simulacion('FirmasEspectrales') },
  { id: 'representacion-par', pasos: 3, componente: RepresentacionPar },
  { id: 'direccion-fluencia', pasos: 3, componente: DireccionFluencia },
  { id: 'igualdad-condiciones-fisicas', pasos: 1, componente: IgualdadCondicionesFisicas },
  { id: 'colision-particular', pasos: 3, componente: ColisionParticular },
  { id: 'resultado-combinacion', pasos: 2, componente: ResultadoCombinacion },
  { id: 'geometria-espectral', pasos: 1, componente: GeometriaEspectral },
  { id: 'cono-fondos', pasos: 1, componente: ConoFondos },
  { id: 'espacio-generado', pasos: 1, componente: EspacioGenerado },
  { id: 'criterio-conico', pasos: 1, componente: CriterioConico },
  { id: 'clasificacion-espectral', pasos: 1, componente: ClasificacionEspectral },
  { id: 'parametros-libres', pasos: 1, componente: ParametrosLibres },
  { id: 'identificabilidad-operaciones', pasos: 1, componente: IdentificabilidadOperaciones },
  { id: 'herencia-colisiones', pasos: 3, componente: HerenciaColisiones },
  { id: 'fibras-operaciones', pasos: 4, componente: FibrasOperaciones },
  { id: 'identificabilidad-parametros-libres', pasos: 1, componente: IdentificabilidadParametrosLibres },
  { id: 'suma-libre', pasos: 1, componente: SumaLibre },
  { id: 'producto-libre', pasos: 1, componente: ProductoLibre },
  { id: 'resta-libre', pasos: 1, componente: RestaLibre },
  { id: 'cociente-libre', pasos: 1, componente: CocienteLibre },
  { id: 'cociente-fijo', pasos: 1, componente: CocienteFijo },
  { id: 'dependencia-concentracion', pasos: 1, componente: DependenciaConcentracion },
  { id: 'margenes-separacion', pasos: 3, componente: MargenesSeparacion },
  { id: 'oscilacion-fondo', pasos: 5, componente: OscilacionFondo },
  { id: 'respuesta-concentracion', pasos: 3, componente: RespuestaConcentracion },
  { id: 'critica-resta', pasos: 5, componente: CriticaResta },
  { id: 'limite-cociente', pasos: 4, componente: LimiteCociente },
  { id: 'critica-cociente', pasos: 5, componente: CriticaCociente },
  { id: 'variacion-fluencia', pasos: 4, componente: VariacionFluencia },
  { id: 'simulacion', pasos: 1, componente: simulacion('Simulacion') },
  { id: 'construccion', pasos: 4, componente: simulacion('Construccion') },
  { id: 'carga-agente', pasos: 4, componente: simulacion('CargaAgente') },
  { id: 'imagenes-simuladas', pasos: 5, componente: simulacion('ImagenesSimuladas') },
  { id: 'condiciones-evaluacion', pasos: 3, componente: simulacion('CondicionesEvaluacion') },
  { id: 'detector-cociente', pasos: 5, componente: simulacion('DetectorCociente') },
  { id: 'detector-resta', pasos: 5, componente: simulacion('DetectorResta') },
  { id: 'calibracion', pasos: 3, componente: simulacion('Calibracion') },
  { id: 'espectros-diseno', pasos: 4, componente: simulacion('EspectrosDiseno') },
  { id: 'barrido', pasos: 5, componente: simulacion('Barrido') },
  { id: 'pares-seleccionados', pasos: 1, componente: simulacion('ParesSeleccionados') },
  { id: 'metricas', pasos: 3, componente: simulacion('Metricas') },
  { id: 'respuesta-carga', pasos: 3, componente: simulacion('RespuestaCarga') },
  { id: 'ruido', pasos: 2, componente: simulacion('Ruido') },
  { id: 'adquisiciones', pasos: 2, componente: simulacion('Adquisiciones') },
  { id: 'umbrales', pasos: 1, componente: simulacion('Umbrales') },
  { id: 'localizacion', pasos: 1, componente: simulacion('Localizacion') },
  { id: 'metodos-kim', pasos: 2, componente: simulacion('MetodosKim') },
  { id: 'comparacion3d', pasos: 1, componente: simulacion('Comparacion3D') },
  { id: 'comparacion-f1', pasos: 2, componente: simulacion('ComparacionF1') },
  { id: 'requisitos', pasos: 3, componente: simulacion('Requisitos') },
  { id: 'referencias', pasos: 1, componente: PortadaReferencias },
  ...bibliografia,
] satisfies Diapositiva[]

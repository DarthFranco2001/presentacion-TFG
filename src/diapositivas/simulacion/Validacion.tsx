import { Fraccion } from '../GraficasConcentracion'
import { Slide } from './Base'
import Grafica from './Grafica'
import Volumenes from './Volumenes'
import datos from './datos.json'

const nombres=['Kim adaptado','Resta 733/758']
const metodos=['ajuste_LLS_MMSE','resta_733_758']
const cargas=[.01,.03,.05,.1,.2,.5,1]
const decimal=(n:number)=>n.toFixed(3).replace('.',',')
type Modo='barrido'|'comparacion'|'calibrado'
function serie(i:number,modo:Modo='barrido',s=30,kVariable=false){
  const filas=datos[modo].filter(r=>r.m===metodos[i]&&!r.b&&r.s===s&&(kVariable?r.e===.1:r.k===(modo==='barrido'?50:32))).sort((a,b)=>kVariable?a.k-b.k:a.e-b.e)
  return {nombre:nombres[i],color:i,valores:filas.map(r=>r.f),sd:filas.map(r=>r.sd)}
}

function Leyenda(){
  return <div className="leyenda"><span className="azul">■ Verdadero positivo</span><span className="oro">● Falso positivo</span><span style={{color:'var(--s5)'}}>× Falso negativo</span></div>
}

export function Metricas() {
  // Cada vóxel de la máscara se almacena como una terna (x, y, z).
  const [vp, fp, fn] = datos.mascaras.ajuste_LLS_MMSE.map(puntos => puntos.length / 3)
  const f1 = 2 * vp / (2 * vp + fp + fn)
  const aciertos = <span className="azul">2 VP</span>
  return <Slide titulo="¿Cómo medimos la detección?"
    nota="Comparamos cada vóxel con la máscara de referencia de los depósitos de oro."
    pie="JanusPA · Método de Kim adaptado · Primera realización · η = 0,1 · 30 dB · K = 32">
    <div className="mitad">
      <Volumenes paneles={[{capa:'ajuste_LLS_MMSE', nombre:'Clasificación de los vóxeles'}]}/>
    </div>
    <div className="metrica-f1">
      <div className="formula" role="math">
        F₁ = <Fraccion arriba={aciertos} abajo={<>{aciertos} + <span className="oro">FP</span> + <span style={{color:'var(--s5)'}}>FN</span></>}/> ≈ {decimal(f1)}
      </div>
      <div className="filas">
        <div><strong className="azul">■ VP · Verdaderos positivos</strong><br/>Hay oro y se detecta.</div>
        <div><strong className="oro">● FP · Falsos positivos</strong><br/>Se indica oro donde no lo hay.</div>
        <div><strong style={{color:'var(--s5)'}}>× FN · Falsos negativos</strong><br/>Hay oro y no se detecta.</div>
      </div>
    </div>
  </Slide>
}

function GraficaCarga({ completo, bandas }: { completo: boolean; bandas: boolean }) {
  const pares = ['810_931', '810_944', completo ? '731_751' : '886_926', '733_758']
  const series = pares.map((par, i) => {
    const resta = i === 3
    const metodo = (resta ? 'resta_' : 'cociente_') + par
    const filas = datos.barrido.filter(r =>
      r.m === metodo && r.s === 30 && r.k === 50 && r.b === bandas
    ).sort((a,b) => a.e - b.e)
    return {
      nombre: (resta ? 'Resta ' : 'Cociente ') + par.replace('_','/'),
      color: [0, 2, 3, 1][i],
      valores: filas.map(r => r.f),
      sd: filas.map(r => r.sd),
    }
  })
  return <section className="carga-f1">
    <h2>Fondo {completo ? 'completo' : 'reducido'}</h2>
    <Grafica xs={cargas} xlabel="Carga efectiva η (escala logarítmica)" log series={series}/>
  </section>
}

export function RespuestaCarga({ paso }: { paso: number }) {
  return <Slide titulo="F₁ en función de la carga efectiva del agente"
    nota={<><strong>Umbral {paso ? 'por bandas' : 'global'}</strong> · SNR de 30 dB · K = 50 · Pares en nm</>}
    pie="Las curvas muestran la media de cinco realizaciones y las franjas, una desviación estándar.">
    <GraficaCarga completo={false} bandas={paso === 1}/>
    <GraficaCarga completo bandas={paso === 1}/>
  </Slide>
}

const paresEvaluados = [
  ['resta_733_758', 'Resta ponderada 733/758 nm', 'Ambos fondos'],
  ['cociente_810_931', 'Cociente 810/931 nm', 'Ambos fondos'],
  ['cociente_810_944', 'Cociente 810/944 nm', 'Ambos fondos'],
  ['cociente_886_926', 'Cociente 886/926 nm', 'Fondo reducido'],
  ['cociente_731_751', 'Cociente 731/751 nm', 'Fondo completo'],
]

const adquisiciones = [1, 2, 5, 10, 20, 30, 40, 50]

function BarridoSNR({ paso, eje }: { paso: number; eje: 'k' | 'e' }) {
  const [metodo, nombre, fondo] = paresEvaluados[paso]
  const porK = eje === 'k'
  const xs = porK ? adquisiciones : cargas
  const etiqueta = porK ? 'Adquisiciones K por longitud de onda' : 'Carga efectiva η'
  return <Slide titulo={porK ? 'F₁ en función del número de adquisiciones' : 'Sensibilidad al ruido'}
    nota={<><strong>{nombre}</strong> · {fondo} · {porK ? 'η = 0,1' : 'K = 50'}</>}
    pie="Las curvas muestran la media de cinco realizaciones y las franjas, una desviación estándar.">
    {[false, true].map(bandas => {
      const series = [20, 30, 40, 50].map((snr, color) => {
        const filas = datos.barrido.filter(r =>
          r.m === metodo && r.s === snr && r.b === bandas && (porK ? r.e === .1 : r.k === 50)
        ).sort((a, b) => a[eje] - b[eje])
        return { nombre: 'SNR ' + snr + ' dB', color, valores: filas.map(r => r.f), sd: filas.map(r => r.sd) }
      })
      return <section key={String(bandas)} className="carga-f1 ruido-f1">
        <h2>Umbral {bandas ? 'por bandas' : 'global'}</h2>
        <Grafica xs={xs} xlabel={etiqueta + ' (escala logarítmica)'} log series={series}/>
      </section>
    })}
  </Slide>
}

export function Ruido({ paso }: { paso: number }) {
  return <BarridoSNR paso={paso} eje="e"/>
}

export function Adquisiciones({ paso }: { paso: number }) {
  return <BarridoSNR paso={paso} eje="k"/>
}

export function Umbrales() {
  const condiciones = datos.barrido.filter(r => r.k === 50 && r.s === 30 && r.e === .1)
  return <Slide titulo="Umbral global frente a umbral por bandas"
    nota="η = 0,1 · SNR de 30 dB · K = 50 · F₁ medio ± desviación estándar de cinco realizaciones"
    pie="Al pasar de un umbral global a cuatro bandas, el F₁ medio cambia menos de 0,01 en los cinco pares.">
    <table className="tabla-umbrales">
      <caption style={{captionSide:'bottom',paddingTop:'1.2cqw',fontSize:'1.55cqw',color:'var(--secundario)'}}>
        Las diferencias se calcularon antes de redondear las medias.
      </caption>
      <thead><tr>
        <th scope="col">Detector y par</th>
        <th scope="col" className="azul">Global</th>
        <th scope="col" className="oro">Por bandas</th>
        <th scope="col">Bandas − global</th>
      </tr></thead>
      <tbody>{paresEvaluados.map(([metodo, nombre]) => {
        const [global, bandas] = [false, true].map(b => condiciones.find(r => r.m === metodo && r.b === b)!)
        const cambio = bandas.f - global.f
        return <tr key={metodo}>
          <td>{nombre}</td>
          {[global, bandas].map(r => <td key={String(r.b)}>
            {decimal(r.f)} ± {decimal(r.sd)}
          </td>)}
          <td className={cambio > 0 ? 'oro' : cambio < 0 ? 'azul' : ''}>
            {cambio > 0 ? '+' : cambio < 0 ? '−' : ''}{decimal(Math.abs(cambio))}
          </td>
        </tr>
      })}</tbody>
    </table>
  </Slide>
}

export function Localizacion() {
  return <Slide titulo="Localización de las nanopartículas de oro"
    nota="Umbral global · η = 0,1 · SNR de 30 dB · K = 50 · Primera realización"
    pie={<div className="leyenda">
      <span className="azul">■ Oro de referencia y verdaderos positivos</span>
      <span className="oro">● Falsos positivos</span>
    </div>}>
    <Volumenes paneles={[
      {capa:'referencia', nombre:'Máscara de referencia'},
      {capa:'ratio_original_global', nombre:'Cociente 810/931 nm'},
      {capa:'tail_global', nombre:'Resta 733/758 nm'},
    ]}/>
  </Slide>
}

export function Comparacion3D(){
  return <Slide titulo="Comparación tridimensional" nota="Corte exploratorio de máximo F₁ · η = 0,1 · 30 dB · K = 32 · Primera realización" pie={<Leyenda/>}>
    <Volumenes paneles={[{capa:'ajuste_LLS_MMSE',nombre:nombres[0]},{capa:'resta_733_758',nombre:nombres[1]}]}/>
  </Slide>
}

export function ComparacionF1({paso}:{paso:number}){
  return <Slide titulo={paso?'Umbral global calibrado':'Máximo exploratorio de F₁'} nota="30 dB · K = 32 por longitud de onda · Media ± una desviación estándar de cinco realizaciones"
    pie={paso?'Los umbrales se fijan con controles. La adaptación de Kim no tiene un corte calibrado.':'Cada corte se elige con la máscara verdadera de la propia realización.'}>
    <Grafica key={paso} xs={cargas} xlabel="Carga efectiva η · Escala logarítmica" log series={(paso?[1]:[0,1]).map(i=>serie(i,paso?'calibrado':'comparacion'))}/>
  </Slide>
}

// Máximos exploratorios del capítulo 4, redondeados como en la tabla del TFG.
const snrKim = [20, 30, 40, 50]
const maximosKim = [
  { nombre: 'Adaptación de Kim', ondas: '740, 760, 780, 800, 820, 840', color: '--texto', marca: '◆', medias: [0.699, 0.719, 0.752, 0.788], sd: [0.009, 0.012, 0.004, 0.005] },
  { nombre: 'Cociente', ondas: '810/944', color: '--verde', marca: '▲', medias: [1.000, 1.000, 1.000, 1.000], sd: [0.001, 0.000, 0.000, 0.000] },
  { nombre: 'Cociente', ondas: '810/931', color: '--azul', marca: '●', medias: [0.995, 0.996, 0.996, 0.996], sd: [0.001, 0.001, 0.001, 0.000] },
  { nombre: 'Cociente', ondas: '886/926', color: '--s4', marca: '×', medias: [0.019, 0.015, 0.018, 0.027], sd: [0.002, 0.000, 0.000, 0.000] },
  { nombre: 'Cociente', ondas: '731/751', color: '--s5', marca: '✚', medias: [0.759, 0.770, 0.766, 0.673], sd: [0.011, 0.005, 0.008, 0.011] },
  { nombre: 'Resta', ondas: '733/758', color: '--oro', marca: '■', medias: [0.984, 0.991, 0.991, 0.993], sd: [0.001, 0.001, 0.000, 0.000] },
]

function CurvasKim() {
  const x = (i: number) => 65 + i * 174
  const y = (v: number) => 22 + (1-v)*282
  const niveles = [1, .8, .6, .4, .2, 0]
  return <g>
    {niveles.map(v => <g key={v}>
      <path d={`M${x(0)} ${y(v)}H${x(3)}`} stroke="currentColor" opacity=".22"/>
      <text x={x(0)-13} y={y(v)+6} textAnchor="end">{String(v).replace('.',',')}</text>
    </g>)}
    {snrKim.map((snr,i) => <text key={snr} x={x(i)} y={332} textAnchor="middle">{snr}</text>)}
    {maximosKim.map(({nombre, ondas, medias, sd, color, marca}) => {
      const puntos = (signo: number) => medias.map((v,i) => [x(i), y(Math.min(1,v+signo*sd[i]))])
      return <g key={ondas} color={'var('+color+')'} fill="currentColor">
        <polygon points={[...puntos(1), ...puntos(-1).reverse()].join(' ')} opacity=".2"/>
        <polyline points={puntos(0).join(' ')} stroke="currentColor" fill="none"
          strokeWidth={3} strokeDasharray={nombre === 'Adaptación de Kim' ? '10 6' : undefined}/>
        {medias.map((v,i) => <g key={i}>
          <title>{nombre} · {ondas} nm · {snrKim[i]} dB · {decimal(v)} ± {decimal(sd[i])}</title>
          <text x={x(i)} y={y(v)+5} fontSize={16} textAnchor="middle">{marca}</text>
        </g>)}
      </g>
    })}
  </g>
}

export function ComparacionKim() {
  return <Slide titulo="Comparación con Kim et al. (2011)"
    nota="F₁ máximo exploratorio · η = 0,1 · Media ± desviación estándar de cinco realizaciones"
    pie="En cada realización se eligió el umbral que maximizaba F₁ con la máscara de referencia.">
    <svg className="grafica-kim" viewBox="0 0 612 376" role="img" aria-label="F₁ frente a SNR">
      <path d="M65 22V304H587" fill="none" stroke="currentColor"/>
      <text transform="translate(17 163) rotate(-90)" textAnchor="middle">F₁</text>
      <text x="326" y="366" textAnchor="middle">SNR (dB)</text>
      <CurvasKim/>
    </svg>
    <div className="leyenda-kim">
      {maximosKim.map(({nombre, ondas, color, marca}) =>
        <div key={ondas} style={{color:'var('+color+')'}}>
          <svg viewBox="0 0 46 22" aria-hidden="true">
            <path d="M0 11H46" stroke="currentColor" strokeWidth="2.5"
              strokeDasharray={nombre === 'Adaptación de Kim' ? '6 4' : undefined}/>
            <text x="23" y="16" textAnchor="middle" fill="currentColor" fontSize="16">{marca}</text>
          </svg>
          <span>{nombre} {nombre === 'Adaptación de Kim' ? <small>{ondas} nm</small> : ondas+' nm'}</span>
        </div>)}
    </div>
  </Slide>
}

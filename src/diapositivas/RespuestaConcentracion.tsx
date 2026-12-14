import { Curva, Ejes, Pagina } from './GraficasConcentracion'

function Ecuacion() {
  const presion = (j: number) => <><i>p</i><sub>{j},i</sub></>
  const termino = (j: number) => <>
    γ<sub>i</sub>ϕ<sub>i</sub>(λ<sub>{j}</sub>)
    ([<b>f</b><sub>i</sub>]<sub>{j}</sub> + <span className="oro"><i>c</i><sub>m,i</sub></span><span className="verde">κ<sub>m</sub>(λ<sub>{j}</sub>)</span>)
  </>
  return <div role="math" className="ecuacion-respuesta">

      <span>{presion(1)} − {presion(2)} =</span>
      <span className="resta-expandida"><span>{termino(1)}</span><span>− {termino(2)}</span></span>
  </div>
}

export default function RespuestaConcentracion({paso}:{paso:number}) {
  return <Pagina titulo="Dependencia de la resta con la concentración" nota="Fondo, parámetro de Grüneisen y fluencias fijos.">
    <div className="columnas-c">
      <div>
        <Ecuacion/>
        <p className="detalle-c">La resta cambia a ritmo constante al aumentar la concentración de oro.</p>
      </div>
      <Ejes etiqueta="Resta de presiones" descripcion="Respuesta creciente, decreciente o constante según la absorción del oro.">
          {[1,-1].slice(0,paso+1).map(signo=>
            <Curva key={signo} color={signo===1?'oro':'azul'}
              valor={t=>.5+signo*.42*t}/>)}
          {paso === 2 && <Curva color="gris" valor={()=>.5}/>}
          <text className="oro" x="339" y="104">Creciente</text>
          {paso >= 1 && <text className="azul" x="339" y="203">Decreciente</text>}
          {paso === 2 && <text className="gris" x="339" y="138">Constante</text>}
        </Ejes>
    </div>
    <p className="conclusion-monotonia">Con el fondo y las fluencias fijos, los <span className="verde">coeficientes de absorción del oro</span> determinan la monotonía.</p>
  </Pagina>
}

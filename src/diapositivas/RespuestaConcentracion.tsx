import { Curva, Ejes, Pagina } from './GraficasConcentracion'

export default function RespuestaConcentracion({paso}:{paso:number}) {
  return <Pagina titulo="Dependencia de la concentración" nota="Fondo, parámetro de Grüneisen y fluencias fijos. Para el cociente, κₘ(λ₂) > 0.">
    <div className="columnas-c comparacion-c">
      {['Resta','Cociente'].map((nombre,j)=><div key={nombre}>
        <h2>{nombre}</h2>
        <Ejes etiqueta="Observación" descripcion={nombre+' creciente, decreciente o constante según la respuesta espectral.'}>
          {j===1 && [1,-1].slice(0,paso+1).map(signo=>
            <path key={signo} className={signo===1?'oro':'azul'} d={`M54 ${150-signo*.46*240}h360`} stroke="currentColor" strokeDasharray="6 6" opacity=".65"/>)}
          {[1,-1,0].slice(0,paso+1).map(signo=>
            <Curva key={signo} color={signo===1?'oro':signo===-1?'azul':'gris'}
              valor={t=>.5+signo*(j===0 ? .42*t : .46*8*t/(1+8*t))}/>)}
        </Ejes>
        <h2>{j===0?'Respuesta afín':'Respuesta con límite finito'}</h2>
      </div>)}
    </div>
  </Pagina>
}

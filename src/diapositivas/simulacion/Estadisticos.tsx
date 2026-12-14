import { Fraccion } from '../GraficasConcentracion'
import { Slide } from './Base'
import './estadisticos.css'

function Indices({ inferior }: { inferior: string }) {
  return <i className="indices-est"><span>Z</span><span>{inferior}</span></i>
}

function Presion({ canal }: { canal: number }) {
  return <>[<b>P̃</b><Indices inferior="k"/>(λ<sub>{canal}</sub>)]<sub><i>v</i></sub></>
}

function Magnitud({ canal }: { canal: number }) {
  return <>max{'{'} |<Presion canal={canal}/>|, σ̂₁, σ̂₂ {'}'}</>
}

function Promedio({ simbolo }: { simbolo: string }) {
  return <>
    <i>{simbolo}</i><Indices inferior="v,K"/> ≔
    <Fraccion arriba="1" abajo={<i>K</i>}/>
    <span className="suma-est"><i>K</i>∑<i>k=1</i></span>
  </>
}

export default function Estadisticos() {
  return <Slide titulo="Estadísticos de detección" nota="Vóxel v · Configuración Z · K adquisiciones por longitud de onda">
    <div className="estadisticos">
      <div>
        <h2 className="azul">Cociente logarítmico</h2>
        <div role="math">
          <Promedio simbolo="S"/> ln
          <span className="corchetes-est">
            <Fraccion arriba={<Magnitud canal={1}/>} abajo={<Magnitud canal={2}/>}/>
          </span>
        </div>
      </div>
      <div>
        <h2 className="oro">Resta ponderada</h2>
        <div role="math">
          <Promedio simbolo="D"/> ( <Presion canal={1}/> − <i>a<sub>G</sub></i> <Presion canal={2}/> )
        </div>
      </div>
    </div>
  </Slide>
}

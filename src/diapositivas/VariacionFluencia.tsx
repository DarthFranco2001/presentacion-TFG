import { Flecha } from './PlanoEspectral'
import { Distancia, Fraccion, Intervalo, Pagina } from './GraficasConcentracion'

export default function VariacionFluencia({paso}:{paso:number}) {
  // Intervalos ilustrativos Q₀=[1,2], Q₁=[3,4]. Cada extremo se escala por r₋ o r₊.
  const delta = [0,.12,.32,.32][paso]
  const bajo = 1-delta
  const alto = 1+delta
  const x = (q:number)=>12+78*q
  const a = x(2*alto), b = x(3*bajo)
  return <Pagina titulo="Resultado 20 · Variaciones de la fluencia óptica" nota="Cada razón intrínseca puede combinarse con cualquier razón de fluencias del intervalo común.">
    <div className="columnas-c">
      <div>
        <div role="math">ρ<sub>i</sub> ≔ <Fraccion arriba="ϕᵢ(λ₁)" abajo="ϕᵢ(λ₂)"/> ∈ [r<sub>−</sub>, r<sub>+</sub>]</div>
        {paso<3 ? <p className="detalle-c">Q₀ y Q₁ reúnen las razones de absorción sin el cromóforo y con él, respectivamente.</p> :
          <div className="entrada-c">
            <div role="math"><i>M</i><span className="indices-voxel"><span>↑</span><span>⊘</span></span> = <span className="oro">r<sub>−</sub> inf Q₁</span> − <span className="azul">r<sub>+</sub> sup Q₀</span></div>
            <p className="detalle-c">El margen ascendente es positivo si y solo si</p>
            <div role="math"><span className="oro">r<sub>−</sub> inf Q₁</span> &gt; <span className="azul">r<sub>+</sub> sup Q₀</span></div>
          </div>}
      </div>
      <div>
        <h2>{['Razón de fluencias fija','El margen se reduce','Las clases se solapan','Se pierde el margen positivo'][paso]}</h2>
        <svg viewBox="0 0 460 252" role="img" aria-label="Al variar la razón de fluencias, los intervalos de ausencia y presencia se ensanchan y llegan a solaparse.">
          <Flecha a={[10,122]} b={[450,122]} fina/>
          <Intervalo izquierda={x(bajo)} derecha={a} y={70} color="azul" nombre="Ausencia"/>
          <Intervalo izquierda={b} derecha={x(4*alto)} y={183} color="oro" nombre="Presencia"/>
          <rect className="movil-c azul" x={a} y="73" width="2" height="66" fill="currentColor"/>
          <rect className="movil-c oro" x={b} y="105" width="2" height="73" fill="currentColor"/>
          {a<b ? <Distancia key={paso} a={a} b={b} y={122} nombre="M↑"/> :
            <rect className="medida-c" x={b} y="73" width={a-b} height="106" fill="currentColor" opacity=".14"/>}
          <text y="237" x="230">Cociente de presiones</text>
        </svg>
      </div>
    </div>
  </Pagina>
}

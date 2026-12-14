import { Flecha } from './PlanoEspectral'
import './representacion-par.css'
import './fibras-operaciones.css'

const operaciones = [
  { nombre: 'Suma', signo: '+', niveles: [1,3,5,7,9,11,13], c: 5, final: 1, y: (x:number,c:number) => c-x },
  { nombre: 'Resta', signo: '−', niveles: [-5,-3,-1,1,3,5], c: -1, final: 3, y: (x:number,c:number) => x-c },
  { nombre: 'Producto', signo: '·', niveles: [1,3,6,10,16,24,34], c: 6, final: 3, y: (x:number,c:number) => c/x },
  { nombre: 'Cociente', signo: '/', niveles: [.16,.35,2/3,1,1.6,3,6], c: 2/3, final: 4, y: (x:number,c:number) => x/c },
]
type Operacion = typeof operaciones[number]

// Cada trayectoria se calcula sobre la fibra, también para el producto.
function curva(op: Operacion, c: number, desde: number, hasta: number) {
  const puntos = []
  for (let i=0; i<=160; i++) {
    const x = desde+(hasta-desde)*i/160
    const y = op.y(x,c)
    if (y>=0 && y<=7 && !(op.signo==='/' && y===0)) puntos.push([x*27,y*27])
  }
  return 'M'+puntos.join(' L')
}

function Grafica({ op, paso }: { op: Operacion; paso: number }) {
  const {nombre,signo,niveles,c,final}=op
  return <div>
    <h2>{nombre}</h2>
    <svg viewBox="0 0 240 235" role="img" aria-label={paso<2 ? 'Fibras de la operación de '+nombre : nombre+' con dos puntos distintos sobre la misma fibra de valor constante c'}>
      <g transform="translate(25 207) scale(1 -1)">
        {niveles.map(n=><path key={n} d={curva(op,n,0,7)} fill="none" stroke="currentColor" strokeWidth="1.5" opacity=".3"/>)}
        {paso>=1 && <path d={curva(op,c,0,7)} fill="none" stroke="currentColor" strokeWidth="2.8"/>}
        <Flecha b={[207,0]} fina/><Flecha b={[0,201]} fina/>
        {paso>=1 && <rect className="azul" x="46" y="73" width="16" height="16" fill="var(--fondo)" stroke="currentColor" strokeWidth="3.5"/>}
        {paso>=2 && <circle className="oro" style={{offsetPath: `path("${curva(op,c,2,final)}")`}} r="7" fill="currentColor" stroke="var(--fondo)" strokeWidth="1.5"/>}
      </g>
      <text x="208" y="228">p¹</text><text x="0" y="33">p²</text>
    </svg>
    <div role="math">p¹ {signo} p² = <i>c</i></div>
  </div>
}

export default function FibrasOperaciones({ paso }: {paso:number}) {
  return <section className="representacion-par fibras-operaciones">
    <h1>Fibras de las operaciones algebraicas</h1>
    <div className="familias">{operaciones.map(op=><Grafica key={op.nombre} op={op} paso={paso}/>)}</div>
    {paso===3 && <div role="math">
      <i>o</i><sub>p</sub>(<i>i</i>₀) ≠ <i>o</i><sub>p</sub>(<i>i</i>₁)
      <span>pero</span>
      <i>o</i><sub>⋆</sub>(<i>i</i>₀) = <i>o</i><sub>⋆</sub>(<i>i</i>₁)
    </div>}
  </section>
}

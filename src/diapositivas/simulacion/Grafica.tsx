const formas=['●','■','▲','◆','✚','×']
const numero=(x:number)=>String(x).replace('.',',')
type Serie={nombre:string;valores:number[];color:number;sd?:number[]}

export default function Grafica({series,xs,xlabel,ylabel='F₁',espectro=false,log=false,min=0}:{
  series:Serie[];xs:number[];xlabel:string;ylabel?:string;espectro?:boolean;log?:boolean;min?:number
}) {
  const normalizar=(n:number)=>log?Math.log10(n):n
  const x=(n:number)=>77+595*(normalizar(n)-normalizar(xs[0]))/(normalizar(xs[xs.length-1])-normalizar(xs[0]))
  const y=(n:number)=>294-267*(n-min)/(1-min)
  const marcas=espectro?[680,730,780,830,880,930,970]:xs
  return <>
    <svg className="grafica" viewBox="0 0 700 375" role="img" aria-label={ylabel+' frente a '+xlabel}>
      {Array.from({length:6},(_,i)=>{
        const valor=+(min+i*(1-min)/5).toFixed(3)
        return <g key={i}><path d={`M77 ${y(valor)}H672`} stroke="currentColor" opacity=".18"/>
          <text x="64" y={y(valor)+6} textAnchor="end">{numero(valor)}</text></g>
      })}
      <path d="M77 20V294H678" stroke="currentColor" fill="none" strokeWidth="1.6"/>
      {marcas.map(n=><text key={n} x={x(n)} y="321" textAnchor="middle">{numero(n)}</text>)}
      <text x="375" y="362" textAnchor="middle" fontSize="21">{xlabel}</text>
      <text transform="translate(18 157) rotate(-90)" textAnchor="middle" fontSize="21">{ylabel}</text>
      {series.map(({nombre,valores,color,sd})=>{
        const puntos=valores.map((v,i)=>[x(xs[i]),y(v)])
        return <g key={nombre} color={'var(--s'+(color+1)+')'} fill="currentColor">
          {sd && <polygon points={[...valores.map((v,i)=>[x(xs[i]),y(Math.min(1,v+sd[i]))]),...valores.map((v,i)=>[x(xs[i]),y(Math.max(min,v-sd[i]))]).reverse()].join(' ')} opacity=".16"/>}
          <polyline className={espectro?'':'curva'} pathLength="1" points={puntos.join(' ')} stroke="currentColor" fill="none" strokeWidth="3.2" strokeLinejoin="round" strokeDasharray={espectro?['','10 4','3 3','14 4 3 4',''][color]:undefined}/>
          {!espectro && puntos.map(([a,b],i)=><text key={i} x={a} y={b+5.5} textAnchor="middle" fontSize="16"><title>{numero(xs[i])+' · '+numero(+valores[i].toFixed(4))}</title>{formas[color]}</text>)}
        </g>
      })}
    </svg>
    <div className="series">{series.map(({nombre,color})=><div className="serie" key={nombre} style={{color:'var(--s'+(color+1)+')'}}>
      {espectro?<svg viewBox="0 0 38 8"><path d="M0 4H38" stroke="currentColor" strokeWidth="3" strokeDasharray={['','10 4','3 3','14 4 3 4',''][color]}/></svg>:formas[color]}
      <span>{nombre}</span></div>)}</div>
  </>
}

import { useEffect, useRef, useState } from 'react'

type Punto = [number, number]
type Tinta = 'azul' | 'gris' | 'oro' | 'texto' | 'verde'
const origen: Punto = [0,0]
const sumar = ([x,y]: Punto,[a,b]: Punto): Punto => [x+a,y+b]
const escalar = ([x,y]: Punto,k: number): Punto => [k*x,k*y]
const limitar = (x: number) => Math.max(0,Math.min(1,x))

// JanusPA, 810 y 931 nm: cocientes espectrales Hb, HbO₂ y GC-AuNP.
// Las magnitudes son ilustrativas. Para el oro se usa la respuesta efectiva.
const hb: Punto = [75,75*1.0583243258754815]
const oxi: Punto = [85,85*1.412962962962963]
const fondo = sumar(hb,oxi)
const pendiente = .5321467622823676
const angulo = Math.atan(pendiente)
const oro = (longitud: number): Punto => [longitud*Math.cos(angulo),longitud*Math.sin(angulo)]
const base: Punto = [92,109]
const distancia = 215
const radio = 32
const objetivo = sumar(base,oro(distancia))

// Interpolación desde la posición actual, incluso al invertir la navegación.
function useEtapa(paso: number) {
  const [etapa, situar] = useState(paso)
  const actual = useRef(paso)
  useEffect(() => {
    const desde = actual.current
    if (desde===paso) return
    const inicio = performance.now()
    const duracion = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 980
    let frame: number
    function mover(t: number) {
      const f = duracion ? limitar((t-inicio)/duracion) : 1
      actual.current = desde+(paso-desde)*(1-Math.cos(Math.PI*f))/2
      situar(actual.current)
      if (f<1) frame = requestAnimationFrame(mover)
    }
    frame=requestAnimationFrame(mover)
    return () => cancelAnimationFrame(frame)
  },[paso])
  return etapa
}

export function Flecha({ a=origen,b,tinta='texto',fina=false }: {a?:Punto;b:Punto;tinta?:Tinta;fina?:boolean}) {
  const l = Math.hypot(b[0]-a[0],b[1]-a[1])
  if(l<1) return null
  const punta = Math.min(l/2, fina ? 9 : 13)
  return <g className={tinta} transform={`translate(${a}) rotate(${Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI})`}>
    <path d={`M0 0H${l-punta/2}`} stroke="currentColor" strokeWidth={fina ? 2 : 3.6}/>
    <path d={`M${l} 0l${-punta} ${punta*.44}v${-punta*.88}Z`} fill="currentColor"/>
  </g>
}

function Nombre({p,tinta='texto',texto}: {p:Punto;tinta?:Tinta;texto:string}) {
  return <text className={tinta} x={p[0]} y={-p[1]} transform="scale(1 -1)" textAnchor="middle">{texto}</text>
}

function Marca({p,oro=false}: {p:Punto;oro?:boolean}) {
  return oro ? <circle cx={p[0]} cy={p[1]} r="6" className="oro" fill="currentColor"/> :
    <rect x={p[0]-7} y={p[1]-7} width="14" height="14" className="azul" fill="none" stroke="currentColor" strokeWidth="3"/>
}

const total = sumar(fondo,oro(110))

function Construccion({t}: {t:number}) {
  const presion: Punto = [total[0]*1.18*.84,total[1]*.74*.84]
  const suma = limitar(t-2)
  const a = escalar(hb,1+(165.11377185*.7/hb[0]-1)*(1-limitar(t-1)))
  const b = escalar(oxi,1+(198.94335203*.7/oxi[0]-1)*(1-limitar(t-1)))
  const inicio = escalar(a,suma)
  return <>
    <g opacity={1-limitar(t)}>
      <path d={`M0 ${presion[1]}H${presion[0]}V0`} stroke="currentColor" strokeDasharray="5 5" fill="none"/>
      <Flecha b={presion}/><Marca p={presion} oro/>
      <Nombre p={sumar(presion,[8,19])} texto="oₚ(i)"/>
    </g>
    <g opacity={limitar(t)}>
      <g opacity={1-limitar(t-3)}>
        <Flecha b={a} tinta="azul"/><Flecha a={inicio} b={sumar(inicio,b)} tinta="verde"/>
        <Nombre p={sumar(a,[35,-10])} tinta="azul" texto="Hb"/>
        <Nombre p={sumar(sumar(inicio,b),[-15,26])} tinta="verde" texto="HbO₂"/>
      </g>
      <g opacity={suma}>
        <Flecha b={fondo} tinta="gris"/>
        {t<=4 && <Nombre p={sumar(fondo,[-47,0])} texto="𝐟ᵢ"/>}
        <Flecha a={fondo} b={sumar(fondo,oro(110*limitar(t-3)))} tinta="oro"/>
        {t>3.2 && t<=4 && <Nombre p={sumar(total,[12,13])} tinta="oro" texto="Oro"/>}
      </g>
    </g>
  </>
}

function Colision({t,comun,x,y}: {t:number;comun:boolean;x:number;y:number}) {
  const avance = comun ? 1 : limitar(t*.52)
  const transformar = ([u,v]:Punto):Punto => [x*u,y*v]
  const punto = transformar(sumar(base,oro(distancia*avance)))
  const a = transformar(base), b = transformar(objetivo)
  return <>
    <circle cx={a[0]} cy={a[1]} r="5" className="gris" fill="currentColor"/>
    <Nombre p={sumar(a,[-14,-25])} texto={comun && t>0 ? "Sin aporte" : "𝐟ᵢ₁"} tinta="gris"/>
    <Flecha a={a} b={punto} tinta="oro"/>
    <Marca p={b}/>
    <Nombre p={sumar(b,[0,23])} texto={comun && t>0 ? "Coincidencia" : "𝐟ᵢ₀"} tinta="azul"/>
    {avance>0 && <Marca p={punto} oro/>}
    {avance===1 && <circle cx={b[0]} cy={b[1]} r="17" fill="none" stroke="currentColor" strokeDasharray="4 3"/>}
  </>
}

// Discos de radio 32. En coordenadas paralelas al oro, el fondo varía en
// x ∈ [-32,32] y el aporte admisible ligado a él mide 110 - 50x/32.
// Su imagen es una elipse de semiejes 18 y 32. Al liberar la combinación
// se obtiene el barrido del disco por todo el intervalo [60,160].
function Regiones({t,libre}: {t:number;libre:boolean}) {
  const f = libre ? 1 : limitar(t-1)
  const expansion = libre ? limitar(t-1) : 0
  const giro = -angulo*180/Math.PI
  return <>
    <g transform={`translate(${base}) rotate(${-giro})`}>
      <circle cx={distancia} r={radio} className="azul region"/>
      <g opacity={libre ? 1 : limitar(t)}>
        <circle r={radio} className="gris region" strokeDasharray="6 4"/>
        {libre && t>0 && <rect x={60-radio} y={-radio} width={2*radio+100*expansion} height={2*radio} rx={radio} opacity={limitar(t)} className="oro region"/>}
        {f>0 && <ellipse opacity={libre ? 1-limitar(t) : 1} cx={110*f} rx={Math.abs(radio-50*f)} ry={radio} className="oro region"/>}
        {[-20,0,20].map((x,j)=>{
          const y = (j-1)*17
          const ligado = (110-50*x/radio)*f
          const largo = libre ? ligado+(60-ligado)*limitar(t)+100*expansion : ligado
          return <g key={j}>
            <circle cx={x} cy={y} r="3" fill="currentColor"/>
            <Flecha a={[x,y]} b={[x+largo,y]} fina tinta="oro"/>
          </g>
        })}
      </g>
    </g>
    <Nombre p={sumar(objetivo,[10,45])} tinta="azul" texto="ℱ₀"/>
    {(libre || t>=1) && <Nombre p={sumar(base,[-14,45])} tinta="gris" texto="ℱ₁"/>}
    {f===1 && <Nombre p={sumar(base,libre ? [105-52*limitar(t)+39*expansion,-6-21*limitar(t)+19*expansion] : [105,-6])} tinta="oro" texto="𝒞"/>}
  </>
}

function Diferencias({t}: {t:number}) {
  const f = limitar(t)
  const inicio = escalar(base,1-f)
  const centro = sumar(inicio,oro(distancia))
  const final = 60+100*limitar(t-1)-45*limitar(t-3)
  return <>
    <circle cx={centro[0]} cy={centro[1]} r={radio*(1+f)} className="azul region"/>
    <Nombre p={sumar(centro,[12,47+32*f])} tinta="azul" texto={f===1?'ℱ₀ − ℱ₁':'ℱ₀'}/>
    <g opacity={1-f}>
      <circle cx={inicio[0]} cy={inicio[1]} r={radio} className="gris region" strokeDasharray="6 4"/>
      <Nombre p={sumar(inicio,[-10,45])} tinta="gris" texto="ℱ₁"/>
      <Flecha a={inicio} b={centro} fina/>
    </g>
    {t>1 && <>
      <path d={`M${oro(60)}L${oro(final)}`} className="oro" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/>
      <Nombre p={[108,15]} tinta="oro" texto="C₊ 𝛋ₘ"/>
    </>}
    {t>2 && <circle cx={oro(156)[0]} cy={oro(156)[1]} r={15*limitar(t-2)*(1-limitar(6*(t-3)))} fill="none" stroke="currentColor" strokeWidth="2"/>}
  </>
}

function Cono({ espacio }: { espacio: boolean }) {
  // Direcciones de la figura cono-fondos-espectrales del capítulo 3.
  const vectores: [Punto, string][] = [
    [[76,249], '1'], [[152,203], '2'], [[234,135], '3'], [[264,64], 'N'],
  ]
  return <>
    <path d={espacio ? 'M0 0H315V315H0Z' : 'M0 0L96.15 315H315V76.36Z'} className="azul" fill="currentColor" fillOpacity=".18"/>
    {vectores.map(([p,n]) => <g key={n} className="azul">
      <Flecha b={p} tinta="azul"/>
      <text x={p[0]+6} y={-p[1]-9} transform="scale(1 -1)">𝜿<tspan dy="5" fontSize="13">{n}</tspan></text>
    </g>)}
    <g className="azul" fill="currentColor">
      {[0,1,2].map(i => <circle key={i} cx={262+5*i} cy={118-12*i} r="1.9"/>)}
    </g>
    {!espacio && <>
      <circle cx="236" cy="226" r="5" fill="currentColor"/>
      <Nombre p={[250,236]} texto="𝐟"/>
    </>}
  </>
}

export default function PlanoEspectral({pagina,paso,eje}: {pagina:number;paso:number;eje:string}) {
  const t=useEtapa(paso)
  const transformacion=pagina===50 ? limitar(t) : pagina===48 ? limitar(t-4) : 0
  const gamma=pagina===50 ? limitar(t-1) : pagina===48 ? limitar(t-5) : 0
  const x=(1+.18*transformacion)*(1-.16*gamma)
  const y=(1-.26*transformacion)*(1-.16*gamma)
  return <svg className="plano-espectral" viewBox="0 0 460 390" role="img" aria-label={eje + ' en λ₁ y λ₂'}>
    <g transform="translate(48 343) scale(1 -1)">
      <g transform={`scale(${x} ${y})`}>
        {Array.from({length:7},(_,i)=><path key={i} d={`M${45*(i+1)} 0V315M0 ${45*(i+1)}H315`} fill="none" stroke="currentColor" opacity=".12"/>)}
        {pagina===48 && <Construccion t={t}/>}
        {(pagina===51 || pagina===52) && <Regiones t={t} libre={pagina===52}/>}
        {pagina===53 && <Diferencias t={t}/>}
        {(pagina===55 || pagina===56 || pagina===57) && <Cono espacio={pagina!==55}/>}
        {pagina===57 && <>
          <Flecha b={[294,32]} tinta="oro"/>
          <Nombre p={[314,32]} tinta="oro" texto="𝜿ₘ"/>
        </>}
      </g>
      {pagina===48 && t>5 && <g opacity={limitar(t-5)}>
        <path d={`M0 ${total[1]*y}H${total[0]*x}V0`} stroke="currentColor" strokeDasharray="5 5" fill="none"/>
        <Marca p={[total[0]*x,total[1]*y]} oro/>
        <Nombre p={[total[0]*x+8,total[1]*y+19]} texto="oₚ(i)"/>
      </g>}
      {(pagina===49 || pagina===50) && <Colision t={t} comun={pagina===50} x={x} y={y}/>}
      <Flecha b={[390,0]} fina/><Flecha b={[0,332]} fina/>
      <Nombre p={[195,-30]} texto={eje + ' en λ₁'}/>
      <text transform="rotate(90) scale(1 -1)" x="166" y="-17" textAnchor="middle">{eje} en λ₂</text>
    </g>
  </svg>
}

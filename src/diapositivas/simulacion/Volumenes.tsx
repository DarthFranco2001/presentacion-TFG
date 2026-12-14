import {useEffect,useRef} from 'react'
import {iniciarGuia} from '../volumenGuia'
import datos from './datos.json'
import '../ejemplo-guia.css'

type Mascara=keyof typeof datos.mascaras
type Capa='referencia'|'cubo'|'vasos'|'tejido'|'ambos'|'oro'|Mascara
type Panel={capa:Capa;nombre:string;detalle?:string}
export default function Volumenes({paneles}:{paneles:Panel[]}) {
  const ref=useRef<HTMLCanvasElement>(null)
  useEffect(()=>{
    const lienzo=ref.current!
    return iniciarGuia(lienzo,(canvas,g)=>{
      const capas=canvas.dataset.paso!.split(',') as Capa[]
      const c=canvas.getContext('2d')!
      const ancho=290*canvas.width/canvas.height
      c.setTransform(canvas.width/ancho,0,0,canvas.height/290,0,0)
      c.clearRect(0,0,ancho,290)
      const estilo=getComputedStyle(canvas.closest('.sim')!)
      capas.forEach((capa,p)=>{
        const centro=ancho*(p+.5)/capas.length
        const grupos = capa === 'referencia' ? [datos.oro] : datos.mascaras[capa as Mascara]
        if(!grupos) {g.dibujar(centro,c,capa as Exclude<Capa,Mascara|'referencia'>);return}
        g.dibujar(centro,c,'tejido',.085)
        grupos.forEach((puntos,j)=>{
          c.fillStyle=c.strokeStyle=estilo.getPropertyValue(['--azul','--oro','--s5'][j])
          for(let k=0;k<puntos.length;k+=3){
            const [u,v]=g.vista.proyectar(puntos[k]-63.5,puntos[k+1]-63.5,puntos[k+2]-63.5)
            const x=centro+u*g.escala,y=145+v*g.escala
            if(j===0)c.fillRect(x-1.2,y-1.2,2.4,2.4)
            if(j===1){c.beginPath();c.arc(x,y,2.5,0,2*Math.PI);c.fill()}
            if(j===2){c.lineWidth=1.6;c.beginPath();c.moveTo(x-2,y-2);c.lineTo(x+2,y+2);c.moveTo(x+2,y-2);c.lineTo(x-2,y+2);c.stroke()}
          }
        })
      })
    })
  },[])
  return <div className="volumenes ejemplo-guia" style={{position:'relative'}}>
    <canvas ref={ref} data-paso={paneles.map(p=>p.capa).join(',')} aria-label="Volúmenes tridimensionales con rotación sincronizada al arrastrar"/>
    <div className="nombres">{paneles.map(({nombre,capa,detalle})=><div key={nombre}>{nombre}
      {detalle && <small>{detalle}</small>}
      {!detalle && capa === 'referencia' && <small>{datos.oro.length/3} vóxeles con oro</small>}
      {!detalle && capa in datos.mascaras && <small>{datos.mascaras[capa as Mascara].map((x,i)=>x.length/3+' '+['VP','FP','FN'][i]).join(' · ')}</small>}
    </div>)}</div>
  </div>
}

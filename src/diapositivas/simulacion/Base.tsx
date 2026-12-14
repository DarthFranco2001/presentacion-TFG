import { useEffect, useRef, type ReactNode } from 'react'
import '../representacion-par.css'
import './simulacion.css'

export function Slide({titulo,nota,pie,children}:{titulo:string;nota?:ReactNode;pie?:ReactNode;children:ReactNode}) {
  return <section className="representacion-par sim">
    <h1>{titulo}</h1><div className="sim-nota">{nota}</div>
    <div className="sim-centro">{children}</div>
    <div className="sim-pie">{pie}</div>
  </section>
}

export function Mapa({archivo,nombre,calor=false}:{archivo:string;nombre?:string;calor?:boolean}) {
  const ref=useRef<HTMLCanvasElement>(null)
  const n=calor?291:archivo.startsWith('corte')?32:128
  useEffect(()=>{
    const ctx=ref.current!.getContext('2d')!
    const abort=new AbortController()
    fetch(import.meta.env.BASE_URL+'simulacion/'+archivo+'.bin',{signal:abort.signal})
      .then(r=>r.arrayBuffer()).then(bytes=>{
        if(abort.signal.aborted) return
        if(bytes.byteLength!==n*n) throw Error('Datos de mapa no válidos '+archivo)
        const frame=ctx.createImageData(n,n)
        const colores=calor?[[11,15,23],[34,51,104],[34,119,158],[61,191,180],[255,224,96]]:
          [[8,12,23],[44,51,97],[31,132,177],[100,219,219],[255,247,176]]
        new Uint8Array(bytes).forEach((v,i)=>{
          const t=v*4/255,k=Math.min(3,Math.floor(t))
          for(let j=0;j<3;j++) frame.data[4*i+j]=colores[k][j]+(t-k)*(colores[k+1][j]-colores[k][j])
          frame.data[4*i+3]=255
        })
        ctx.putImageData(frame,0,0)
        ctx.canvas.dataset.mapa=archivo
      }).catch(e=>{if(!abort.signal.aborted)console.error(e)})
    return ()=>abort.abort()
  },[archivo,n,calor])
  return <figure><canvas ref={ref} width={n} height={n} aria-label={nombre??archivo}/>{nombre && <figcaption>{nombre}</figcaption>}</figure>
}

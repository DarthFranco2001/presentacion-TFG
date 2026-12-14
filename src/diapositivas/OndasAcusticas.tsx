export default function OndasAcusticas({ fotograma, alCargar }: { fotograma: number; alCargar: () => void }) {
  return (
    <svg x="160" y="0" width="640" height="570" overflow="hidden"
      viewBox={`${(fotograma % 8) * 320} ${Math.floor(fotograma / 8) * 285} 320 285`}>
      <image className="ondas-signos" href={import.meta.env.BASE_URL + 'figuras/januspa/ondas-840-signos.png'}
        width="2560" height="3705" />
      <image className="ondas-color" href={import.meta.env.BASE_URL + 'figuras/januspa/ondas-840.png'} width="2560" height="3705" onLoad={alCargar} />
    </svg>
  )
}

const trazos = {
  anterior: 'm14 6-6 6 6 6',
  siguiente: 'm10 6 6 6-6 6',
  sol: 'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  contraste: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 3v18m3-16v14m3-11v8',
  luna: 'M20.5 14.2A8.8 8.8 0 0 1 9.8 3.5a9 9 0 1 0 10.7 10.7Z',
  ampliar: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  reducir: 'M9 3v6H3m12-6v6h6m0 6h-6v6m-6 0v-6H3',
}

export default function Icono({ nombre }: { nombre: keyof typeof trazos }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={trazos[nombre]} />
    </svg>
  )
}

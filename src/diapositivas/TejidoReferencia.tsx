const figuras = import.meta.env.BASE_URL + 'figuras/januspa/'

export function MarcoTejido() {
  return <path d="M480 130 679 200 480 270 281 200Z M281 200v263l199 70 199-70V200 M480 270v263"
    fill="none" stroke="currentColor" strokeWidth="2" opacity=".45" />
}

export function TejidoReferencia() {
  return (['oscuro', 'claro', 'daltonismo'] as const).map(tema => (
    <image key={tema} className={`tejido tejido-${tema}`} width="960" height="570"
      href={figuras + 'tejido' + (tema === 'oscuro' ? '' : '-' + tema) + '.png'} />
  ))
}

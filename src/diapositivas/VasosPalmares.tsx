export default function VasosPalmares() {
  return (
    <section className="portada" style={{ gridTemplateColumns: '1fr 42cqw', gap: '5cqw', alignItems: 'center', padding: '2cqw 5cqw 0' }}>
      <p style={{ margin: 0, fontSize: '3.15cqw', lineHeight: 1.23, fontWeight: 500, letterSpacing: '-.03em', textWrap: 'balance' }}>
        Permite visualizar la <span className="enfasis" style={{ whiteSpace: 'nowrap' }}>absorción de luz</span> en los tejidos mediante la detección de <span className="enfasis" style={{ whiteSpace: 'nowrap' }}>ondas acústicas</span>.
      </p>
      <svg viewBox="840 101 800 800" overflow="hidden" width="100%" role="img"
        aria-label="Vasos sanguíneos de la palma de una mano. El color indica la profundidad de los vasos.">
        <desc>Scientific Reports (2018), figura 1b. https://doi.org/10.1038/s41598-018-19161-z</desc>
        <image href={import.meta.env.BASE_URL + 'figuras/vasos-palmares-fig1.jpg'} width="1650" height="1840" />
      </svg>
    </section>
  )
}

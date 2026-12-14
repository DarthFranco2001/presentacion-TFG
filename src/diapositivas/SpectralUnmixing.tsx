import './spectral-unmixing.css'

export default function SpectralUnmixing() {
  return (
    <section className="portada separacion-espectral">
      <h1 lang="en">Spectral unmixing</h1>
      <div className="diagrama-espectral" role="math"
        aria-label="De las presiones iniciales P sub cero en la posición r para las longitudes de onda lambda uno, lambda dos hasta lambda i mayúscula, a las concentraciones locales c sub uno, c sub dos hasta c sub ene en la posición r.">
        <div>
          <span><i>P</i><sub>0</sub>(<b>r</b>, <span className="lambda-uno"><i>λ</i><sub>1</sub></span>)</span>
          <span><i>P</i><sub>0</sub>(<b>r</b>, <span className="lambda-dos"><i>λ</i><sub>2</sub></span>)</span>
          <span>⋮</span>
          <span><i>P</i><sub>0</sub>(<b>r</b>, <span className="lambda-final"><i>λ</i><sub><i>I</i></sub></span>)</span>
        </div>
        <svg viewBox="0 0 180 48" aria-hidden="true">
          <path d="M3 24H176M155 4L176 24L155 44" fill="none" stroke="currentColor"
            strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div>
          <span><i>c</i><sub>1</sub>(<b>r</b>)</span>
          <span><i>c</i><sub>2</sub>(<b>r</b>)</span>
          <span>⋮</span>
          <span><i>c</i><sub><i>N</i></sub>(<b>r</b>)</span>
        </div>
      </div>
    </section>
  )
}

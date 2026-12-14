import './imagenes-biomedicas.css'

export default function ImagenesBiomedicas() {
  return (
    <section className="imagenes-biomedicas" aria-labelledby="titulo-imagenes-biomedicas">
      <h1 id="titulo-imagenes-biomedicas">¿Qué es una imagen biomédica?</h1>
      <div className="proceso-imagen">
        <div className="bloque-imagen">Fenómeno físico</div>
        <span aria-hidden="true">→</span>
        <div className="bloque-imagen">Medición de señales y formación de la imagen</div>
        <span aria-hidden="true">→</span>
        <div className="bloque-imagen">
          Información biológica
          <ul>
            <li>Estructura</li>
            <li>Composición</li>
            <li>Funcionamiento</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

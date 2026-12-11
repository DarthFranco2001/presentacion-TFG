import './modalidades.css'

export default function Modalidades() {
  const ruta = import.meta.env.BASE_URL + 'figuras/modalidades/'
  return (
    <section className="modalidades" aria-labelledby="titulo-modalidades">
      <h1 id="titulo-modalidades">¿Qué es una imagen biomédica?</h1>
      <figure>
        <div className="imagen-modalidad"><img src={ruta + 'radiografia.jpg'} alt="Huesos de la mano izquierda en una radiografía frontal" /></div>
        <figcaption>Radiografía</figcaption>
      </figure>
      <figure>
        <div className="imagen-modalidad"><img src={ruta + 'ecografia.jpg'} alt="Ecografía de un embarazo de doce semanas" /></div>
        <figcaption>Ecografía</figcaption>
      </figure>
      <figure>
        <div className="imagen-modalidad"><img src={ruta + 'resonancia.jpg'} alt="Corte sagital de la cabeza por resonancia magnética" /></div>
        <figcaption>Resonancia magnética</figcaption>
      </figure>
      <figure>
        <div className="imagen-modalidad fotoacustica">
          <svg viewBox="9 101 799 799" role="img" aria-label="Vasos sanguíneos de la palma a 795 nm">
            <image href={ruta + 'fotoacustica.jpg'} width="1650" height="1840" />
          </svg>
        </div>
        <figcaption>Fotoacústica</figcaption>
      </figure>
    </section>
  )
}

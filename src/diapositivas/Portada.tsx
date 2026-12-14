import './portada.css'

export default function Portada() {
  return (
    <section className="portada-tfg" aria-labelledby="titulo-tfg">
      <header>
        <strong>Universidad de Costa Rica</strong>
        <p>Facultad de Ingeniería · Escuela de Ingeniería Eléctrica</p>
      </header>
      <h1 id="titulo-tfg">
        Prueba experimental para detección<br/>
        optimizada de agentes de contraste exógenos<br/>
        utilizando imágenes fotoacústicas<br/>
        de dos longitudes de onda
      </h1>
      <footer>
        <strong>Franco Castro Chaves</strong>
        <p>Ciudad Universitaria Rodrigo Facio</p>
      </footer>
    </section>
  )
}

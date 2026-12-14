function Preguntas({ destacarUso }: { destacarUso: boolean }) {
  return (
    <section className="portada" style={{ textAlign: 'center' }}>
      <h1 style={{ lineHeight: 1.4 }}>
        <span className={destacarUso ? undefined : 'enfasis'}>¿Qué es?</span><br />
        <span className={destacarUso ? 'enfasis' : undefined}>¿Para qué sirve?</span>
      </h1>
    </section>
  )
}

export default function PreguntasDefinicion() {
  return <Preguntas destacarUso={false} />
}

export function PreguntasUso() {
  return <Preguntas destacarUso />
}

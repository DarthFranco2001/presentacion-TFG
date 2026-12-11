import { diapositivas } from './diapositivas/indice'
import Visor from './presentacion/Visor'

export default function App() {
  return <Visor diapositivas={diapositivas} />
}

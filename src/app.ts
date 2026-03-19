import { Usuario} from "./usuario.js"
import { ServicioUsuario } from "./servicioUsuario.js"

const servicio = new ServicioUsuario();

servicio.agregar(new Usuario(1,"Felipe"));
servicio.agregar(new Usuario(2,"Ana"));

console.log(servicio.listar());
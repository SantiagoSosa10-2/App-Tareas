import Button from "./Button";
import "./Tarea.css"

function Tarea ({tarea,editarTarea,eliminarTarea}) {
    return(
        <div className="tarea completada">
            <p className="texto-tarea">{tarea}</p>
            <Button funcion={editarTarea}>Editar</Button>
            <Button funcion={eliminarTarea}>Eliminar</Button>

        </div>
    )
}
export default Tarea
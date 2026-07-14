import Button from "./Button";
import Input from "./Input"

function nuevaTarea (){

    const agregarTarea = () => {}
    return (
        <div className="nueva-tarea">
            <Input tipo={"text"}/>
            <Button funcion={agregarTarea()}>Agregar tarea</Button>
        </div>

    )
}

export default nuevaTarea
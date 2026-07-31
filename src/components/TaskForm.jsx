import Button from "./Button"
import Input from "./Input"
import "./TaskForm.css"

export function TaskForm (){
    const agregar = () => {}
    return(
        <>
        
        <div className="TaskForm">
            <Input tipo={"text"}/>
            <Button funcion={agregar()}>Agregar</Button>
        </div>
        </>
    )
}

export default TaskForm
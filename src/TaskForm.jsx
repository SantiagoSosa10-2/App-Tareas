import Button from "./components/Button"
import Input from "./components/Input"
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
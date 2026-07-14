import NuevaTarea from "./components/nuevaTarea"
import Tarea from "./components/Tarea"
function App (){
  return (
    <>
    <NuevaTarea/>
    <Tarea tarea={"Tarea 1"} 
    editarTarea={()=>{}}
    eliminarTarea={()=>{}}
    />
    </>
  )
}

export default App
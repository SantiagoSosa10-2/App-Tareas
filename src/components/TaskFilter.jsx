import  "./TaskFilter.css"

export function TaskFilter (){
    return(
        <>



    <div>
      <button onClick={() => cambiarFiltro("todas")}>
        Todas
      </button>

      <button onClick={() => cambiarFiltro("pendientes")}>
        Pendientes
      </button>

      <button onClick={() => cambiarFiltro("completadas")}>
        Completadas
      </button>
    </div>
  

        </>
    )
}

export default TaskFilter
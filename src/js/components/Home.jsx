import React, { useEffect, useState } from "react";

const Home = () => {
  const [tareas, setTareas] = useState([]);
  const [nuevaTarea, setNuevaTarea] = useState("");

  useEffect(() => {
    fetch('https://playground.4geeks.com/todo/users/miggy1312')
      .then(response => response.json())
      .then(data => {
        setTareas(data.todos);
      })
      .catch(error => console.log(error));
  }, []);

  const agregarTarea = () => {
    if (!nuevaTarea.trim()) {
      alert('Por favor, ingresa una tarea válida');
      return;
    }

    fetch('https://playground.4geeks.com/todo/todos/miggy1312', {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        label: nuevaTarea,
        is_done: false
      })
    })
    .then(response => response.json())
    .then(data => {
      setTareas([...tareas, data]);
      setNuevaTarea('');
    })
    .catch(error => console.log(error));
  }

  const eliminarTarea = (id) => {
    fetch(`https://playground.4geeks.com/todo/todos/${id}`, {
        method: "DELETE"
    })
    .then(response => {
        if (response.ok) {
            const tareasFiltradas = tareas.filter(tarea => tarea.id !== id);
            setTareas(tareasFiltradas);
        }
    })
    .catch(error => console.log(error));
  }

  return (
    <div className="contenedor">
      <h1>Mi Lista de Tareas</h1>
      
      <div className="input-container">
        <input 
          type="text" 
           
          placeholder="Escribe una tarea..." 
          value={nuevaTarea}
          onChange={(e) => setNuevaTarea(e.target.value)}
        />
        <button className="btn btn-warning" onClick={agregarTarea}>
          Agregar
        </button>
      </div>

      <ul className="lista-tareas">
        {tareas.map((tarea) => (
          <li key={tarea.id} className="tarea-item">
            {tarea.label}
            <button 
              className="boton-eliminar" 
              onClick={() => eliminarTarea(tarea.id)}
            >
              Eliminar 🗑️
            </button>
          </li>
        ))}
      </ul>
      
      <p className="mt-3 text-muted">{tareas.length} tareas pendientes</p>
    </div>
  );
};

export default Home;
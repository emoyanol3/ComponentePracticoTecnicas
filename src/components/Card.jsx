import { useState } from "react";

function Card({ titulo, descripcion }) {

  const [mostrar, setMostrar] = useState(false);

  // Función flecha con parámetro
  const cambiarEstado = (estadoActual) => {

    if (estadoActual === true) {
      setMostrar(false);
    } else {
      setMostrar(true);
    }
  };

  return (
    <div className="card">

      <h3>{titulo}</h3>

      <button
        onClick={() => cambiarEstado(mostrar)}
        className="btn-card"
      >
        {mostrar ? "Ocultar información" : "Mostrar información"}
      </button>

      {mostrar && (
        <p className="descripcion">
          {descripcion}
        </p>
      )}

    </div>
  );
}

export default Card;
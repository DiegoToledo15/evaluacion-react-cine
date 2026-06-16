import { useState } from "react";
import Encabezado from "./components/Encabezado";
import TarjetaPelicula from "./components/TarjetaPelicula";
import "./App.css";

function App() {
  const [entradas, setEntradas] = useState(1);

  return (
    <div className="contenedor">
      <Encabezado />

      <div className="formulario">
        <label>N° de entradas:</label>
        <input
          type="number"
          min="1"
          value={entradas}
          onChange={(e) => setEntradas(e.target.value)}
        />
      </div>

      <TarjetaPelicula entradas={entradas} />
    </div>
  );
}

export default App;

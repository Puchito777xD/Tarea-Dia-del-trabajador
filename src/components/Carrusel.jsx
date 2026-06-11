import { useState } from "react";

function Carrusel({ imagenes }) {
  const [actual, setActual] = useState(0);

  const anterior = () => {
    setActual(actual === 0 ? imagenes.length - 1 : actual - 1);
  };

  const siguiente = () => {
    setActual(actual === imagenes.length - 1 ? 0 : actual + 1);
  };

  return (
    <div style={styles.contenedor}>
      <button onClick={anterior} style={styles.boton}>{"<"}</button>
      <img src={imagenes[actual]} alt="imagen" style={styles.imagen} />
      <button onClick={siguiente} style={styles.boton}>{">"}</button>
    </div>
  );
}

const styles = {
  contenedor: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "white",
    border: "2px solid #8B0000",
    borderRadius: "8px",
    padding: "10px",
    width: "55%",
  },
  imagen: {
    width: "100%",
    height: "250px",
    objectFit: "cover",
    borderRadius: "6px",
  },
  boton: {
    backgroundColor: "#8B0000",
    color: "yellow",
    border: "none",
    padding: "10px 16px",
    fontSize: "20px",
    cursor: "pointer",
    borderRadius: "6px",
  },
};

export default Carrusel;
import { useState } from "react";
import Card from "../components/Card";

const datos = [
  {
    titulo: "¿Sabías que...?",
    descripcion: "El 1 de mayo fue declarado feriado nacional en Bolivia por mandato constitucional. Tanto el sector público como el privado suspenden actividades.",
  },
  {
    titulo: "Origen del día",
    descripcion: "El Día del Trabajador nació en 1889 en París, en honor a los obreros de Chicago que lucharon por la jornada de 8 horas de trabajo en 1886.",
  },
  {
    titulo: "Primera celebración",
    descripcion: "La primera celebración del Día del Trabajo en Bolivia fue en 1918 en La Paz, con una gran marcha de trabajadores exigiendo mejores condiciones laborales.",
  },
  {
    titulo: "Los mineros",
    descripcion: "Los trabajadores mineros fueron la vanguardia del movimiento sindical boliviano, liderando las celebraciones del 1 de mayo desde la Revolución de 1952.",
  },
  {
    titulo: "La COB",
    descripcion: "La Central Obrera Boliviana (COB), fundada en 1952, es la principal organización sindical del país y encabeza cada año la marcha del 1 de mayo.",
  },
  {
    titulo: "Salario mínimo",
    descripcion: "Cada 1 de mayo el gobierno anuncia el nuevo salario mínimo nacional. En 2025 se fijó en Bs 2.750, con un incremento del 10%.",
  },
];

function Feriado() {
  const [actual, setActual] = useState(0);

  const siguiente = () => {
    setActual((actual + 1) % datos.length);
  };

  const anterior = () => {
    setActual(actual === 0 ? datos.length - 1 : actual - 1);
  };

  return (
    <div style={styles.pagina}>
      <div style={styles.contenedor}>
        <h2 style={styles.subtitulo}>Datos Curiosos del Feriado</h2>

        <div style={styles.tarjeta}>
          <h3 style={styles.titulo}>{datos[actual].titulo}</h3>
          <p style={styles.descripcion}>{datos[actual].descripcion}</p>
          <div style={styles.indicador}>
            {datos.map((_, i) => (
              <span
                key={i}
                style={{
                  ...styles.punto,
                  backgroundColor: i === actual ? "#8B0000" : "#ccc",
                }}
              />
            ))}
          </div>
        </div>

        <div style={styles.botones}>
          <button onClick={anterior} style={styles.boton}>← Anterior</button>
          <span style={styles.contador}>{actual + 1} / {datos.length}</span>
          <button onClick={siguiente} style={styles.boton}>Siguiente →</button>
        </div>
      </div>

      <Card
        titulo="Feriado Nacional"
        descripcion="El 1 de mayo es feriado nacional en Bolivia. Las familias descansan y se realizan marchas en honor a los trabajadores de todo el país."
      />
    </div>
  );
}

const styles = {
  pagina: {
    display: "flex",
    flexDirection: "row",
    gap: "20px",
    padding: "20px",
    backgroundColor: "yellow",
    minHeight: "400px",
    alignItems: "center",
    justifyContent: "center",
  },
  contenedor: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    width: "55%",
    gap: "15px",
  },
  subtitulo: {
    color: "#8B0000",
    fontSize: "20px",
  },
  tarjeta: {
    backgroundColor: "white",
    border: "2px solid #8B0000",
    borderRadius: "8px",
    padding: "30px",
    width: "100%",
    minHeight: "180px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
  },
  titulo: {
    color: "#8B0000",
    fontSize: "20px",
    textAlign: "center",
  },
  descripcion: {
    color: "#333",
    fontSize: "15px",
    textAlign: "center",
    lineHeight: "1.6",
  },
  indicador: {
    display: "flex",
    gap: "8px",
    marginTop: "10px",
  },
  punto: {
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    display: "inline-block",
  },
  botones: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },
  boton: {
    backgroundColor: "#8B0000",
    color: "yellow",
    border: "none",
    padding: "10px 20px",
    fontSize: "14px",
    cursor: "pointer",
    borderRadius: "6px",
    fontWeight: "bold",
  },
  contador: {
    color: "#8B0000",
    fontWeight: "bold",
    fontSize: "16px",
  },
};

export default Feriado;
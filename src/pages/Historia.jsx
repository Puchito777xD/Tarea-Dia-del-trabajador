import { useState } from "react";

const resumenes = [
  {
    titulo: "🏭 Los inicios (1886 - 1918)",
    descripcion:
      "Todo comenzó en Chicago en 1886, cuando miles de obreros se declararon en huelga exigiendo la jornada de 8 horas. Bolivia se sumó a esta lucha en 1918 con su primera marcha en La Paz, donde trabajadores exigieron mejores condiciones laborales.",
  },
  {
    titulo: "⛏️ La era minera (1920 - 1950)",
    descripcion:
      "Los trabajadores mineros se convirtieron en el motor del movimiento obrero boliviano. En 1944 se fundó la Federación Sindical de Trabajadores Mineros en Huanuni, marcando un hito en la organización laboral del país.",
  },
  {
    titulo: "🔥 La Revolución de 1952",
    descripcion:
      "La Revolución Nacional de 1952 fue un punto de quiebre. Se fundó la Central Obrera Boliviana (COB) y se promulgaron leyes que reconocían el derecho a la sindicalización y la negociación colectiva.",
  },
  {
    titulo: "📉 Crisis y resistencia (1980s)",
    descripcion:
      "Bolivia vivió una profunda crisis económica en los años 80. A pesar de ello, los trabajadores resistieron y siguieron celebrando el 1 de mayo como símbolo de lucha y esperanza.",
  },
  {
    titulo: "🛢️ Nacionalización (2006)",
    descripcion:
      "El 1 de mayo de 2006, el presidente Evo Morales anunció la nacionalización de los hidrocarburos bolivianos, uno de los anuncios más históricos hechos en un Día del Trabajador en Bolivia.",
  },
  {
    titulo: "🕊️ Hoy en día",
    descripcion:
      "Actualmente la COB encabeza cada año marchas multitudinarias por todo el país. El 1 de mayo sigue siendo escenario de anuncios importantes como el incremento del salario mínimo nacional.",
  },
];

const personajes = [
  {
    nombre: "Juan Lechín Oquendo",
    rol: "Líder sindical minero",
    descripcion:
      "Fundador y primer secretario ejecutivo de la COB en 1952. Fue el líder sindical más influyente de Bolivia, representando a los trabajadores mineros durante décadas.",
  },
  {
    nombre: "Víctor Paz Estenssoro",
    rol: "Presidente de Bolivia",
    descripcion:
      "Durante su gobierno en los años 50 promulgó leyes que reconocían el derecho a la sindicalización y la negociación colectiva, transformando los derechos laborales en Bolivia.",
  },
  {
    nombre: "Federico Escobar",
    rol: "Dirigente minero",
    descripcion:
      "Histórico dirigente de los mineros de Siglo XX. Luchó incansablemente por los derechos de los trabajadores mineros y fue una figura clave en el movimiento obrero boliviano.",
  },
  {
    nombre: "Domitila Chungara",
    rol: "Activista obrera",
    descripcion:
      "Esposa de minero y líder del Comité de Amas de Casa del Siglo XX. Llevó la voz de los trabajadores bolivianos a nivel internacional, siendo reconocida mundialmente.",
  },
];

function Historia() {
  const [resumenActual, setResumenActual] = useState(0);
  const [personajeActual, setPersonajeActual] = useState(0);

  const siguienteResumen = () => {
    setResumenActual((resumenActual + 1) % resumenes.length);
  };

  const anteriorResumen = () => {
    setResumenActual(resumenActual === 0 ? resumenes.length - 1 : resumenActual - 1);
  };

  const siguientePersonaje = () => {
    setPersonajeActual((personajeActual + 1) % personajes.length);
  };

  const anteriorPersonaje = () => {
    setPersonajeActual(personajeActual === 0 ? personajes.length - 1 : personajeActual - 1);
  };

  return (
    <div style={styles.pagina}>

      {/* RESUMEN */}
      <div style={styles.contenedor}>
        <h2 style={styles.subtitulo}>Historia del Día del Trabajador</h2>
        <div style={styles.tarjeta}>
          <h3 style={styles.titulo}>{resumenes[resumenActual].titulo}</h3>
          <p style={styles.descripcion}>{resumenes[resumenActual].descripcion}</p>
          <div style={styles.indicador}>
            {resumenes.map((_, i) => (
              <span
                key={i}
                style={{
                  ...styles.punto,
                  backgroundColor: i === resumenActual ? "#8B0000" : "#ccc",
                }}
              />
            ))}
          </div>
        </div>
        <div style={styles.botones}>
          <button onClick={anteriorResumen} style={styles.boton}>← Anterior</button>
          <span style={styles.contador}>{resumenActual + 1} / {resumenes.length}</span>
          <button onClick={siguienteResumen} style={styles.boton}>Siguiente →</button>
        </div>
      </div>

      {/* CARD PERSONAJES */}
      <div style={styles.cardContenedor}>
        <h2 style={styles.subtitulo}>Personajes Influyentes</h2>
        <div style={styles.card}>
          <h3 style={styles.titulo}>{personajes[personajeActual].nombre}</h3>
          <p style={styles.rol}>{personajes[personajeActual].rol}</p>
          <p style={styles.descripcion}>{personajes[personajeActual].descripcion}</p>
          <div style={styles.indicador}>
            {personajes.map((_, i) => (
              <span
                key={i}
                style={{
                  ...styles.punto,
                  backgroundColor: i === personajeActual ? "#8B0000" : "#ccc",
                }}
              />
            ))}
          </div>
        </div>
        <div style={styles.botones}>
          <button onClick={anteriorPersonaje} style={styles.boton}>← Anterior</button>
          <span style={styles.contador}>{personajeActual + 1} / {personajes.length}</span>
          <button onClick={siguientePersonaje} style={styles.boton}>Siguiente →</button>
        </div>
      </div>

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
  cardContenedor: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    width: "35%",
    gap: "15px",
  },
  subtitulo: {
    color: "#8B0000",
    fontSize: "18px",
    textAlign: "center",
  },
  tarjeta: {
    backgroundColor: "white",
    border: "2px solid #8B0000",
    borderRadius: "8px",
    padding: "25px",
    width: "100%",
    minHeight: "180px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
  },
  card: {
    backgroundColor: "white",
    border: "2px solid #8B0000",
    borderRadius: "8px",
    padding: "20px",
    width: "100%",
    minHeight: "180px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
  },
  titulo: {
    color: "#8B0000",
    fontSize: "17px",
    textAlign: "center",
  },
  rol: {
    color: "#555",
    fontSize: "13px",
    fontStyle: "italic",
    textAlign: "center",
  },
  descripcion: {
    color: "#333",
    fontSize: "14px",
    textAlign: "center",
    lineHeight: "1.6",
  },
  indicador: {
    display: "flex",
    gap: "8px",
    marginTop: "8px",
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

export default Historia;
function Card({ titulo, descripcion }) {
  return (
    <div style={styles.card}>
      <h2 style={styles.titulo}>{titulo}</h2>
      <p style={styles.descripcion}>{descripcion}</p>
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: "white",
    border: "2px solid #8B0000",
    borderRadius: "8px",
    padding: "20px",
    width: "35%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  titulo: {
    color: "#8B0000",
    textAlign: "center",
    marginBottom: "10px",
  },
  descripcion: {
    color: "#333",
    textAlign: "center",
    fontSize: "14px",
  },
};

export default Card;
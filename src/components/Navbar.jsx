import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.link}>Bienvenida</Link>
      <Link to="/historia" style={styles.link}>Historia</Link>
      <Link to="/personajes" style={styles.link}>Personajes</Link>
      <Link to="/feriado" style={styles.link}>Feriado</Link>
    </nav>
  );
}

const styles = {
  nav: {
    backgroundColor: "yellow",
    display: "flex",
    justifyContent: "center",
    gap: "40px",
    padding: "12px",
    borderTop: "2px solid #8B0000",
    borderBottom: "2px solid #8B0000",
  },
  link: {
    color: "#8B0000",
    fontWeight: "bold",
    textDecoration: "none",
    fontSize: "16px",
  },
};

export default Navbar;
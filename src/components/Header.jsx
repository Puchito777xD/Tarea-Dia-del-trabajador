function Header() {
  return (
    <header style={styles.header}>
      <h1>Día del Trabajo en Bolivia</h1>
    </header>
  );
}

const styles = {
  header: {
    backgroundColor: "#8B0000",
    color: "yellow",
    textAlign: "center",
    padding: "15px",
    fontSize: "24px",
  },
};

export default Header;
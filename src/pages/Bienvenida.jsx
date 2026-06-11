import Carrusel from "../components/Carrusel";
import Card from "../components/Card";
import img1 from "../assets/bienvenida1.jpg";
import img2 from "../assets/bienvenida2.jpg";

const imagenes = [img1, img2];

function Bienvenida() {
  return (
    <div style={styles.pagina}>
      <Carrusel imagenes={imagenes} />
      <Card
        titulo="¡Bienvenidos!"
        descripcion="El 1 de mayo Bolivia celebra el Día del Trabajo, una fecha importante para los trabajadores bolivianos."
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
};

export default Bienvenida;
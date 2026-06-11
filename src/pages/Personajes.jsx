import Carrusel from "../components/Carrusel";
import Card from "../components/Card";
import img1 from "../assets/personajes1.jpg";
import img2 from "../assets/personajes2.jpg";
import img3 from "../assets/personajes3.jpg";
const imagenes = [img1, img2, img3];
function Personajes() {
  return (
    <div style={styles.pagina}>
      <Carrusel imagenes={imagenes} />
      <Card
        titulo="Personajes Importantes"
        descripcion="Líderes sindicales y trabajadores anónimos han sido protagonistas de la historia laboral boliviana a lo largo de los años."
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

export default Personajes;
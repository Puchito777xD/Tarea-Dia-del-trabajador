import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Bienvenida from "./pages/Bienvenida";
import Historia from "./pages/Historia";
import Personajes from "./pages/Personajes";
import Feriado from "./pages/Feriado";

function App() {
  return (
    <BrowserRouter>
      <div style={styles.contenedor}>
        <Header />
        <Navbar />
        <main style={styles.main}>
          <Routes>
            <Route path="/" element={<Bienvenida />} />
            <Route path="/historia" element={<Historia />} />
            <Route path="/personajes" element={<Personajes />} />
            <Route path="/feriado" element={<Feriado />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

const styles = {
  contenedor: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
    backgroundColor: "yellow",
  },
  main: {
    flex: 1,
  },
};

export default App;
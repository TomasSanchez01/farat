import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Productos from "./pages/Productos";
import Nosotros from "./pages/Nosotros";
import Contacto from "./pages/Contacto";
import Cocina4hornallas from "./components/Cocina4hornallas";
import MultipleEco from "./components/multipleeco";
import MultipleFun from "./components/multiplefun";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/Cocina4hornallas" element={<Cocina4hornallas />} />
        <Route path="/productos/multiple-eco" element={<MultipleEco />} />
        <Route path="/productos/multiple-fun" element={<MultipleFun />} />
        {/* Puedes agregar más rutas aquí */}
      </Routes>
    </Router>
  );
}

export default App;

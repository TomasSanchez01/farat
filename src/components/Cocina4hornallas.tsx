import ProductDetail from "../components/ProductDetail";
import Footer from "./Footer";
import Navbar from "./Navbar";

const producto4Hornallas = {
  title: "Cocina 4 Hornallas ECO",
  description:
    "Modelo compacto y funcional, ideal para hogares modernos. Ofrece un equilibrio perfecto entre tamaño, eficiencia y diseño.",
  images: [
    "/cuatroHornallas.PNG",
    "/cuatroHornallas2.png",
    "/cuatroHornallas3.png",
    "/cuatroHornallas4.png",
  ],
  specs: [
    "Medidas: 60cm x 85cm x 60cm",
    "Material: Acero inoxidable",
    "Quemadores: 4 quemadores industriales",
    "Horno: Con visor y termómetro frontal",
  ],
  use: "Ideal para cocinas domésticas exigentes o espacios gastronómicos reducidos. Permite un uso continuo y una cocción pareja en horno y hornallas.",
  includes: [
    "Diseño compacto y moderno",
    "Encendido a chispero",
    "Puerta con visor templado",
  ],
};

const Cocina4Hornallas = () => {
  return (
    <div>
      <Navbar />
      <ProductDetail product={producto4Hornallas} />
      <Footer></Footer>
    </div>
  );
};

export default Cocina4Hornallas;

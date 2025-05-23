import ProductDetail from "../components/ProductDetail";
import Footer from "./Footer";
import Navbar from "./Navbar";

const productoMultipleEco = {
  title: "Multiple ECO",
  description:
    "Cocina industrial de alto rendimiento, diseñada para brindar versatilidad y durabilidad en espacios gastronómicos exigentes.",
  images: ["/multipleeco.png", "/multipleeco2.png", "/multipleeco3.png"],
  specs: [
    "Medidas: 90cm x 90cm x 60cm",
    "Material: Acero inoxidable",
    "Quemadores: 6 quemadores industriales",
    "Horno: Gran capacidad con termómetro integrado",
  ],
  use: "Ideal para restaurantes, cocinas de hoteles, comedores industriales y food trucks que necesiten alto volumen de cocción con robustez garantizada.",
  includes: [
    "Rejillas reforzadas",
    "Diseño robusto",
    "Encendido a chispero",
    "Puerta con visor",
  ],
};

const MultipleEco = () => {
  return (
    <div className="">
      <Navbar></Navbar>
      <ProductDetail product={productoMultipleEco} />
      <Footer></Footer>
    </div>
  );
};

export default MultipleEco;

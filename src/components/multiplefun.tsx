import ProductDetail from "../components/ProductDetail";
import Footer from "./Footer";
import Navbar from "./Navbar";

const productoMultipleFun = {
  title: "Multiple FUN",
  description:
    "Modelo profesional con gran capacidad, plancha incorporada y diseño estético pensado para el alto rendimiento gastronómico.",
  images: [
    "/multiplefun.png",
    "/multiplefun2.png",
    "/multiplefun3.png",
    "/multiplefun4.png",
  ],
  specs: [
    "Medidas: 90cm x 90cm x 60cm",
    "Material: Acero inoxidable pulido",
    "Quemadores: 6 quemadores + plancha",
    "Horno: De gran volumen con visor y termómetro",
  ],
  use: "Perfecta para chefs profesionales y emprendimientos gastronómicos. Su plancha permite cocinar carnes, vegetales y más sin necesidad de utensilios adicionales.",
  includes: [
    "Plancha de acero templado",
    "Rejillas removibles",
    "Encendido con chispero",
    "Puerta con visor templado",
  ],
};

const MultipleFun = () => {
  return (
    <div>
      <Navbar />
      <ProductDetail product={productoMultipleFun} />
      <Footer></Footer>
    </div>
  );
};

export default MultipleFun;

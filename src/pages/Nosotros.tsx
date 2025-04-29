import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const AboutHero = () => {
  return (
    <>
      <Navbar />
      <section className="relative h-[80vh] w-full text-white">
        {/* Imagen de fondo */}
        <img
          src="/bg/nosotros.jpg"
          alt="Sobre nosotros"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Degradado lateral */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />

        {/* Contenido abajo a la izquierda */}
        <div className="relative z-10 h-full flex flex-col justify-end p-6 md:p-16">
          <div className="max-w-2xl space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold font-mono leading-tight">
              Sobre
              <br />
              nosotros
            </h1>
            <p className="text-sm md:text-base text-gray-100">
              Desde nuestros inicios apostamos a la excelencia en cada proyecto
              que emprendemos. Creemos en el poder del trabajo colaborativo, la
              innovación constante y el compromiso con nuestros clientes para
              entregar soluciones duraderas, eficientes y estéticamente
              funcionales.
            </p>
          </div>
        </div>
      </section>
      <Footer></Footer>
    </>
  );
};

export default AboutHero;

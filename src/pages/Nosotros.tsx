import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const AboutPage = () => {
  return (
    <>
      <Navbar />

      {/* Hero con imagen de fondo */}
      <section className="relative h-[80vh] w-full text-white">
        <img
          src="/equipo-trabajo.jpg"
          alt="Sobre nosotros"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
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

      {/* Sección de historia y valores */}
      <section className="bg-[#1C1C1C] text-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-mono mb-4 text-[#40AEEF]">
              Nuestra Historia
            </h2>
            <p className="text-gray-300 leading-relaxed">
              Somos una empresa familiar con más de 20 años de experiencia en el
              diseño y fabricación de cocinas, anafes y hornos para el sector
              profesional y doméstico. Nos caracterizamos por trabajar con
              materiales de alta calidad, innovación en cada modelo y un
              servicio personalizado.
            </p>
          </div>
          <div>
            <img
              src="/equipo-trabajo2.jpg"
              alt="Equipo de trabajo"
              className="rounded-xl shadow-lg w-full object-cover h-[350px]"
            />
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="bg-[#151515] text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-mono mb-10 text-[#40AEEF]">
            Nuestros Valores
          </h2>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div>
              <h3 className="text-xl font-semibold mb-2">Compromiso</h3>
              <p className="text-gray-300 text-sm">
                Acompañamos a nuestros clientes desde la idea inicial hasta la
                entrega del producto final.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Calidad</h3>
              <p className="text-gray-300 text-sm">
                Utilizamos materiales y procesos que garantizan un resultado
                confiable y duradero.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Innovación</h3>
              <p className="text-gray-300 text-sm">
                Nos actualizamos constantemente para ofrecer soluciones modernas
                y eficientes.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default AboutPage;

import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const Contacto = () => {
  return (
    <div>
      <Navbar />

      <section className="bg-white mt-28 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-medium mb-1">
            Contactanos.
          </h2>
          <span className="inline-block mb-10 text-2xl">--</span>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-neutral-800">
            <input
              type="text"
              placeholder="Nombre y Apellido"
              className="bg-gray-100 p-3 rounded-md w-full"
            />
            <input
              type="email"
              placeholder="Email"
              className="bg-gray-100 p-3 rounded-md w-full"
            />

            <input
              type="tel"
              placeholder="Teléfono"
              className="bg-gray-100 p-3 rounded-md w-full"
            />
            <input
              type="text"
              placeholder="Código postal"
              className="bg-gray-100 p-3 rounded-md w-full"
            />
            <input
              type="text"
              placeholder="Número de documento"
              className="bg-gray-100 p-3 rounded-md w-full md:col-span-2"
            />

            <select className="bg-gray-100 p-3 rounded-md w-full">
              <option disabled selected>
                Elija localidad...
              </option>
              <option>Rosario</option>
              <option>Córdoba</option>
              <option>Buenos Aires</option>
            </select>

            <input
              type="text"
              placeholder="Motivo"
              className="bg-gray-100 p-3 rounded-md w-full"
            />

            <select className="bg-gray-100 p-3 rounded-md w-full md:col-span-2">
              <option>Ventas, Consultas o Sugerencias</option>
              <option>Soporte Técnico</option>
              <option>Reclamos</option>
            </select>

            <textarea
              placeholder="Dejanos tu consulta"
              rows={4}
              className="bg-gray-100 p-3 rounded-md w-full md:col-span-2 resize-none"
            />

            <button
              type="submit"
              className="bg-[#22272B] text-white py-3 px-6 rounded-md hover:bg-neutral-800 transition md:col-span-2"
            >
              Enviar consulta
            </button>
          </form>
        </div>
      </section>
      <div className="bg-gradient-to-r from-neutral-800 to-neutral-900 text-white py-16 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-medium mb-6">¿Alguna duda?</h2>
        <a
          href="/faq" // Cambiá esto si tenés otra ruta
          className="inline-block border border-white text-white px-6 py-3 rounded-full text-sm md:text-base hover:bg-white hover:text-black transition"
        >
          Consultá nuestras preguntas frecuentes
        </a>
      </div>

      {/* Mapa de Google */}
      <div className="w-full">
        <iframe
          title="Ubicación en Google Maps"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3347.346710697013!2d-60.721443399999956!3d-32.9682534!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95b7ad32bbf1d86b%3A0x3bd10980d7be535f!2sFarat%20Metalurgica!5e0!3m2!1ses-419!2sar!4v1744844271539!5m2!1ses-419!2sar"
          width="100%"
          height="450"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full"
        ></iframe>
      </div>

      <Footer></Footer>
    </div>
  );
};

export default Contacto;

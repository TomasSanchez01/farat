import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-10 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Logo + redes */}
        <div className="flex flex-col items-start space-y-6">
          {/* Logo */}
          <div className="text-2xl font-bold">Fábrica</div>

          {/* Redes */}
          <div className="flex space-x-6 text-xl">
            <a
              href="#"
              aria-label="Facebook"
              className="hover:opacity-80 transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="hover:opacity-80 transition"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              aria-label="YouTube"
              className="hover:opacity-80 transition"
            >
              <FaYoutube />
            </a>
          </div>
        </div>

        {/* Enlaces */}
        <div className="flex flex-col space-y-4 text-sm">
          <a href="#" className="hover:text-gray-300 transition">
            Nosotros
          </a>
          <a href="#" className="hover:text-gray-300 transition">
            Soporte y garantía
          </a>
          <a href="#" className="hover:text-gray-300 transition">
            Contacto
          </a>
          <a href="#" className="hover:text-gray-300 transition">
            Preguntas frecuentes
          </a>
        </div>

        {/* Contacto */}
        <div className="text-sm space-y-4">
          <div>
            <p className="font-bold">ROSARIO:</p>
            <p>Ovidio Lagos 5843</p>
            <p>+54 (0341) 462 2626</p>
          </div>
          <div>
            <p className="font-bold mt-4">SECTOR REPUESTOS:</p>
            <p>0341 462 2424 (Interno 1035)</p>
          </div>
          <div>
            <p className="font-bold mt-4">POSTVENTAS:</p>
            <p>0810-888-6673</p>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-xs text-gray-400 text-center mt-10">
        © {new Date().getFullYear()} Todos los derechos reservados por Fábrica
        SRL.
      </div>
    </footer>
  );
};

export default Footer;

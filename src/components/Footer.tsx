import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#1C1C1C] text-white py-10 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Logo + redes */}
        <div className="flex flex-col items-start space-y-6">
          <img src="/Logo.png" alt="Grupo FARAT" className="h-30 w-auto" />
          <div className="flex space-x-5 text-xl">
            <a
              href="#"
              aria-label="Facebook"
              className="hover:text-[#40AEEF] transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="hover:text-[#40AEEF] transition"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              aria-label="YouTube"
              className="hover:text-[#40AEEF] transition"
            >
              <FaYoutube />
            </a>
          </div>
        </div>

        {/* Enlaces */}
        <div className="flex flex-col space-y-3 text-sm">
          <a href="#" className="hover:text-[#40AEEF] transition">
            Nosotros
          </a>
          <a href="#" className="hover:text-[#40AEEF] transition">
            Soporte y garantía
          </a>
          <a href="#" className="hover:text-[#40AEEF] transition">
            Contacto
          </a>
          <a href="#" className="hover:text-[#40AEEF] transition">
            Preguntas frecuentes
          </a>
        </div>

        {/* Información de contacto */}
        <div className="text-sm space-y-5">
          <div>
            <p className="font-semibold text-[#40AEEF]">ROSARIO:</p>
            <p>Ovidio Lagos 5843</p>
            <p>+54 (0341) 462 2626</p>
          </div>
          <div>
            <p className="font-semibold text-[#40AEEF]">SECTOR REPUESTOS:</p>
            <p>0341 462 2424 (Interno 1035)</p>
          </div>
          <div>
            <p className="font-semibold text-[#40AEEF]">POSTVENTAS:</p>
            <p>0810-888-6673</p>
          </div>
        </div>
      </div>

      {/* Footer inferior */}
      <div className="text-xs text-gray-500 text-center mt-10">
        © {new Date().getFullYear()} Todos los derechos reservados por Grupo
        FARAT SRL.
      </div>
    </footer>
  );
};

export default Footer;

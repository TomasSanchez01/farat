import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="relative w-full h-screen bg-neutral-700 text-white overflow-hidden">
      {/* Texto principal */}
      <div className="absolute z-20 left-1/2 top-[60%] -translate-x-1/2 -translate-y-1/2 text-center md:text-left px-4 md:px-0">
        <h1 className="text-white font-mono font-bold text-4xl md:text-6xl leading-tight whitespace-pre-line">
          Aliados en tus{"\n"}momentos{"\n"}más importantes
        </h1>
      </div>

      {/* Redes y línea lateral (solo en desktop) */}
      <div className="hidden md:flex absolute z-20 left-6 top-1/2 -translate-y-1/2 flex-col items-center space-y-6">
        <p className="text-[14px] rotate-[-90deg] tracking-wide whitespace-nowrap mb-10">
          Seguinos en nuestras redes
        </p>
        <div className="w-px h-24 bg-white mb-4 mt-20" />
        <div className="flex flex-col space-y-4 text-lg">
          <a href="#" className="hover:opacity-80 transition">
            <FaFacebookF />
          </a>
          <a href="#" className="hover:opacity-80 transition">
            <FaInstagram />
          </a>
          <a href="#" className="hover:opacity-80 transition">
            <FaYoutube />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

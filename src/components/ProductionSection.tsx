import { FaBolt, FaCogs, FaLightbulb } from "react-icons/fa";

const data = [
  {
    icon: <FaLightbulb />,
    title: "Innovación",
    desc: "Cada producto nace del compromiso por mejorar día a día lo que hacemos.",
  },
  {
    icon: <FaCogs />,
    title: "Tecnología",
    desc: "Procesos de producción con maquinaria de última generación.",
  },
  {
    icon: <FaBolt />,
    title: "Desarrollo",
    desc: "Diseñamos nuevas soluciones enfocadas en la experiencia del usuario.",
  },
];

const ProductionSection = () => {
  return (
    <section className="relative bg-neutral-900 text-white py-24 px-6 overflow-hidden">
      {/* Fondo imagen + overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: "url('/bg/produccion.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />

      {/* Contenido */}
      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <p className="text-sm uppercase tracking-widest text-gray-300 mb-2">
          Viví a tu gusto
        </p>
        <h2 className="text-4xl md:text-5xl font-bold font-mono mb-16">
          Revolución en producción
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.map((item, i) => (
            <div
              key={i}
              className="bg-white/10 backdrop-blur-md rounded-xl p-6 flex flex-col items-center text-center hover:bg-white/20 transition duration-300"
            >
              <div className="text-3xl mb-4 text-white">{item.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-gray-200">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductionSection;

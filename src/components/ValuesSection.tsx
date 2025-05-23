import { FaTools, FaLeaf, FaUsers } from "react-icons/fa";

const values = [
  {
    icon: <FaTools />,
    title: "Experiencia",
    description:
      "Más de tres décadas brindando soluciones gastronómicas que se adaptan a cada espacio y necesidad.",
  },
  {
    icon: <FaLeaf />,
    title: "Innovación",
    description:
      "Apostamos al diseño funcional, materiales duraderos y tecnologías que mejoran la eficiencia.",
  },
  {
    icon: <FaUsers />,
    title: "Equipo Humano",
    description:
      "Nuestro equipo está compuesto por especialistas comprometidos en cada etapa del proyecto.",
  },
];

const ValuesSection = () => {
  return (
    <section className="bg-[#1C1C1C] py-20 px-6">
      <div className="max-w-7xl mx-auto grid gap-8 md:grid-cols-3">
        {values.map((value, index) => (
          <div
            key={index}
            className="bg-white/5 hover:bg-white/10 backdrop-blur-md text-white p-8 rounded-xl shadow-md transition duration-300 flex flex-col space-y-4"
          >
            <div className="w-14 h-14 flex items-center justify-center bg-[#40AEEF]/20 text-[#40AEEF] rounded-full text-2xl">
              {value.icon}
            </div>
            <h3 className="text-xl font-semibold tracking-wide text-white font-mono">
              {value.title}
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              {value.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ValuesSection;

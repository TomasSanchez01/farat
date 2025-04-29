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
    <section className="bg-neutral-900 py-16 px-6">
      <div className="max-w-7xl mx-auto grid gap-8 md:grid-cols-3">
        {values.map((value, index) => (
          <div
            key={index}
            className="bg-neutral-800 text-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col space-y-4"
          >
            <div className="w-12 h-12 flex items-center justify-center bg-white/10 rounded-full text-xl">
              {value.icon}
            </div>
            <h3 className="text-xl font-semibold tracking-wide">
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

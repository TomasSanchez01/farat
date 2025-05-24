const FeatureSection = () => {
  return (
    <section className="bg-[#1C1C1C] py-24 px-6 text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Texto */}
        <div>
          <p className="text-sm uppercase tracking-widest text-[#40AEEF] mb-2">
            Línea Industrial
          </p>
          <h2 className="text-4xl md:text-5xl font-bold font-mono leading-tight mb-6">
            Calidad
            <br />
            Profesional
          </h2>
          <p className="text-base text-gray-300 leading-relaxed">
            En nuestra fábrica, entendemos la importancia de contar con un
            aliado excepcional en la cocina. Por eso, desarrollamos una línea de
            productos diseñados para superar expectativas y adaptarse a las
            exigencias de cada proyecto.
          </p>
        </div>

        {/* Imagen */}
        <div className="w-full flex justify-center">
          <img
            src="/fritera-industrial.jpg"
            alt="Producto profesional"
            className="max-w-[500px] w-full h-auto object-contain rounded-md shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;

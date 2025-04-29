const FeatureSection = () => {
  return (
    <section className="bg-gradient-to-r from-white to-neutral-100 py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Texto */}
        <div className="text-neutral-900">
          <p className="text-sm font-semibold uppercase tracking-wide mb-2">
            Línea Industrial
          </p>
          <span className="inline-block mb-4 text-2xl text-black font-extrabold leading-tight font-mono">
            Calidad
            <br />
            Profesional
          </span>
          <p className="text-base leading-relaxed text-neutral-700 mt-4">
            En nuestra fábrica, entendemos la importancia de contar con un
            aliado excepcional en la cocina. Por eso, desarrollamos una línea de
            productos diseñados para superar expectativas y adaptarse a las
            exigencias de cada proyecto.
          </p>
        </div>

        {/* Imagen */}
        <div className="w-full">
          <img
            src="/products/fritera-industrial.jpg" // reemplazá con la tuya
            alt="Producto profesional"
            className="w-full h-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;

const ArchitectureSection = () => {
  return (
    <section className="relative h-[600px] w-full text-white">
      {/* Fondo imagen */}
      <img
        src="/bg/desarrollos.jpg" // cambialo por tu imagen real
        alt="Desarrollos"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay degradado derecha */}
      <div className="absolute inset-0 bg-gradient-to-l from-black/70 via-black/30 to-transparent" />

      {/* Contenido */}
      <div className="relative z-10 max-w-7xl mx-auto h-full flex items-center justify-end px-6">
        <div className="w-full md:w-1/2 text-right">
          <p className="text-sm font-medium mb-2">Línea Arquitectura</p>
          <h2 className="text-4xl md:text-5xl font-mono font-semibold leading-tight mb-6">
            Desarrollos
            <br />
            Listos
          </h2>
          <p className="text-sm md:text-base text-gray-200">
            En nuestra empresa entendemos la importancia de contar con un aliado
            excepcional en la cocina. Por eso, desarrollamos una línea pensada
            para satisfacer las más altas exigencias culinarias y elevar tu
            experiencia gastronómica al siguiente nivel.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ArchitectureSection;

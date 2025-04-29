const products = [
  {
    name: "Cocina",
    model: "DOPPIA",
    image: "/CocinaDobleHorno3638.png", // reemplazá con tus paths reales
    link: "#",
  },
  {
    name: "AirFryer",
    model: "BARI",
    image: "/Horno-Bari.png",
    link: "#",
  },
  {
    name: "Anafe",
    model: "PREGO",
    image: "/AnafePrego.png",
    link: "#",
  },
];

const ProductShowcase = () => {
  return (
    <section className="bg-neutral-900 py-16 px-4">
      <div className="max-w-7xl mx-auto grid gap-6 md:grid-cols-3">
        {products.map((product, index) => (
          <div
            key={index}
            className="relative overflow-hidden rounded-lg shadow-lg group h-[450px]"
          >
            <img
              src={product.image}
              alt={`${product.name} ${product.model}`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-6">
              <h3 className="text-white text-xl font-semibold">
                {product.name}
              </h3>
              <p className="text-white text-2xl font-bold">{product.model}</p>
              <a
                href={product.link}
                className="mt-4 inline-block border border-white text-white text-sm px-4 py-2 rounded-full hover:bg-white hover:text-black transition"
              >
                Ver más &gt;
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductShowcase;

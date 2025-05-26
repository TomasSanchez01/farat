import { Link } from "react-router-dom";

const products = [
  {
    name: "Cocina",
    model: "4 Hornallas ECO",
    image: "/cuatroHornallas.PNG", // asegurate que exista en /public
    link: "/Cocina4hornallas",
  },
  {
    name: "Cocina",
    model: "Multiple ECO",
    image: "multipleeco.png",
    link: "/multiple-eco",
  },
  {
    name: "Cocina",
    model: "Multiple FUN",
    image: "multiplefun.png",
    link: "/multiple-fun",
  },
];

const ProductShowcase = () => {
  return (
    <section className="bg-[#1C1C1C] py-20 px-4">
      <div className="max-w-7xl mx-auto grid gap-8 md:grid-cols-3">
        {products.map((product, index) => (
          <div
            key={index}
            className="relative rounded-xl overflow-hidden shadow-md group h-[460px] border border-white/10"
          >
            <img
              src={product.image}
              alt={`${product.name} ${product.model}`}
              className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6">
              <h3 className="text-white text-lg font-medium tracking-wider">
                {product.name}
              </h3>
              <p className="text-white text-2xl font-bold font-mono">
                {product.model}
              </p>
              <Link
                to={product.link}
                className="mt-4 inline-block border border-white text-white text-sm px-5 py-2 rounded-full hover:bg-[#40AEEF] hover:text-black transition"
              >
                Ver más &gt;
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductShowcase;

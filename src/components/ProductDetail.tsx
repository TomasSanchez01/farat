import React, { useState } from "react";

interface Product {
  title: string;
  description: string;
  images: string[];
  specs: string[];
  use: string;
  includes: string[];
}

interface ProductDetailProps {
  product: Product;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product }) => {
  const [mainImage, setMainImage] = useState(product.images[0]);

  return (
    <div className="bg-[#1C1C1C] h-screen mt-20 text-white min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
        {/* Galería tipo Solreal */}
        <div className="flex gap-4">
          <div className="flex flex-col gap-2">
            {product.images.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`miniatura ${i}`}
                onClick={() => setMainImage(src)}
                className={`w-20 h-20 object-contain cursor-pointer border rounded-md p-1 ${
                  mainImage === src ? "border-[#40AEEF]" : "border-white/10"
                }`}
              />
            ))}
          </div>
          <div className="flex-1 flex items-center justify-center bg-white p-4 h-[400px]">
            <img
              src={mainImage}
              alt={product.title}
              className="max-h-full max-w-full object-contain"
            />
          </div>
        </div>

        {/* Detalles del producto */}
        <div>
          <h1 className="text-3xl font-bold mb-4 text-[#40AEEF]">
            {product.title}
          </h1>
          <p className="text-gray-300 mb-6">{product.description}</p>

          <h2 className="text-xl font-semibold mb-2 text-white">
            Especificaciones Técnicas
          </h2>
          <ul className="list-disc list-inside text-gray-300 mb-6">
            {product.specs.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <h2 className="text-xl font-semibold mb-2 text-white">
            ¿Para qué sirve?
          </h2>
          <p className="italic text-gray-400 mb-6">{product.use}</p>

          <h2 className="text-xl font-semibold mb-2 text-white">Incluye</h2>
          <ul className="list-disc list-inside text-gray-300">
            {product.includes.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

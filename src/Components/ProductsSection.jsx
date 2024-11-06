// import React from "react";

// const ProductsSection = () => {
//   return (
//     <section id="products" className="py-20 bg-gray-100">
//       <h2 className="text-3xl font-bold text-center">Our Products</h2>
//       <div className="mt-10 max-w-4xl mx-auto">
//         {/* Implement product carousel or cards here */}
//       </div>
//     </section>
//   );
// };

// export default ProductsSection;

import React from "react";
import corn from "../assets/images/corn.png";
import wheat from "../assets/images/wheat.png";
import soybeans from "../assets/images/soybeans.png";

const ProductsSection = () => {
  const products = [
    { name: "Soybeans", description: "High-quality GMO & Non-GMO soybeans", image: soybeans },
    { name: "Wheat", description: "Premium wheat varieties sourced globally", image: wheat },
    { name: "Corn", description: "Reliable GMO & Non-GMO corn sources", image: corn },
  ];

  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800">Our Products</h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Explore our selection of premium agri-commodities sourced globally to meet your needs.
        </p>
      </div>

      <div className="flex overflow-x-auto space-x-6 px-4 md:px-10 lg:justify-center">
        {products.map((product, index) => (
          <div
            key={index}
            className="max-w-[300px] flex-shrink-0 bg-white rounded-lg 
            shadow-lg hover:shadow-2xl transition-shadow duration-300"
          >
            <img
              src={product.image}
              alt={`${product.name}`}
              className="h-48 w-full  object-cover rounded-t-lg"
            />
            <div className="p-6 text-center">
              <h3 className="text-2xl font-semibold text-gray-800">{product.name}</h3>
              <p className="text-gray-600 mt-2">{product.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductsSection;


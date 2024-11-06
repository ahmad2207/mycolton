// import React from "react";

// const points = [
//   { title: "Global Reach", description: "Offices and partnerships around the world." },
//   { title: "Sustainability", description: "Strong commitment to sustainable trade." },
//   { title: "Market Access", description: "Direct access to high-growth markets." },
//   { title: "Experienced Team", description: "Seasoned professionals in global trade." },
// ];

// const WhyChooseUs = () => {
//   return (
//     <section id="why-choose-us" className="py-20 bg-white text-center">
//       <h2 className="text-3xl font-bold">Why Choose Us</h2>
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-10 max-w-5xl mx-auto">
//         {points.map((point, index) => (
//           <div key={index} className="p-6 bg-gray-100 rounded-lg shadow-md">
//             <h3 className="text-xl font-semibold">{point.title}</h3>
//             <p className="mt-2">{point.description}</p>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default WhyChooseUs;


import React from "react";
import { FaGlobe, FaLeaf, FaChartPie, FaUsers } from "react-icons/fa";

const points = [
  { icon: FaGlobe, title: "Global Reach", description: "Offices and partnerships around the world." },
  { icon: FaLeaf, title: "Sustainability", description: "Commitment to sustainable trade practices." },
  { icon: FaChartPie, title: "Market Access", description: "Direct access to high-growth markets." },
  { icon: FaUsers, title: "Experienced Team", description: "Seasoned professionals in global trade." },
];

const WhyChooseUs = () => {
  return (
    <section id="why-choose-us" className="py-20 bg-cover" style={{ backgroundImage: "url('/path-to-why-choose-us-background.jpg')" }}>
      <div className="bg-white bg-opacity-80 py-10 rounded-lg shadow-lg max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-800">Why Choose Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
          {points.map((point, index) => (
            <div key={index} className="text-center p-6 bg-gray-100 rounded-lg shadow-md">
              <point.icon className="text-blue-500 text-4xl mb-4" />
              <h3 className="text-xl font-semibold text-gray-700">{point.title}</h3>
              <p className="mt-2 text-gray-600">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

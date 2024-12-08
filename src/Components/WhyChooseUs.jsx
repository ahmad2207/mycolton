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


// import React from "react";
// import { FaGlobe, FaLeaf, FaChartPie, FaUsers } from "react-icons/fa";

// const points = [
//   { icon: FaGlobe, title: "Global Reach", description: "Offices and partnerships around the world." },
//   { icon: FaLeaf, title: "Sustainability", description: "Commitment to sustainable trade practices." },
//   { icon: FaChartPie, title: "Market Access", description: "Direct access to high-growth markets." },
//   { icon: FaUsers, title: "Experienced Team", description: "Seasoned professionals in global trade." },
// ];

// const WhyChooseUs = () => {
//   return (
//     <section id="why-choose-us" className="py-20 bg-cover" style={{ backgroundImage: "url('/path-to-why-choose-us-background.jpg')" }}>
//       <div className="bg-white bg-opacity-80 py-10 rounded-lg shadow-lg max-w-6xl mx-auto">
//         <h2 className="text-3xl font-bold text-center text-gray-800">Why Choose Us</h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
//           {points.map((point, index) => (
//             <div key={index} className="text-center p-6 bg-gray-100 rounded-lg shadow-md">
//               <point.icon className="text-blue-500 text-4xl mb-4" />
//               <h3 className="text-xl font-semibold text-gray-700">{point.title}</h3>
//               <p className="mt-2 text-gray-600">{point.description}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default WhyChooseUs;

import React from "react";
import CountUp from "react-countup";
import { FaGlobe, FaLeaf, FaHandshake, FaUsers } from "react-icons/fa";

const WhyChooseUs = () => {
  const features = [
    {
      icon: <FaGlobe className="text-blue-500 text-6xl mb-6" />,
      title: "Global Reach",
      description: "Expanding networks and partnerships across all continents.",
    },
    {
      icon: <FaLeaf className="text-green-500 text-6xl mb-6" />,
      title: "Sustainability",
      description: "Commitment to sustainable and ethical business practices.",
    },
    {
      icon: <FaHandshake className="text-yellow-500 text-6xl mb-6" />,
      title: "Trusted Partners",
      description: "Collaborating with reputable organizations worldwide.",
    },
    {
      icon: <FaUsers className="text-purple-500 text-6xl mb-6" />,
      title: "Experienced Team",
      description: "A collective of seasoned professionals driving innovation.",
    },
  ];

  return (
    <section id="why-choose-us" className="py-20 bg-gradient-to-b from-blue-100 to-blue-50">
      <div className="text-center mb-12">
        <h2 className="text-5xl font-bold text-gray-800">Why Choose Us</h2>
        <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
          Discover the unique benefits of partnering with us for your trading, advisory, and brokering needs. Here's what sets us apart.
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {features.map((feature, index) => (
          <div
            key={index}
            className="group bg-white rounded-lg shadow-lg p-8 flex flex-col items-center text-center hover:bg-blue-500 hover:text-white transition duration-300 transform hover:-translate-y-2"
          >
            {feature.icon}
            <h3 className="text-2xl font-semibold mb-3 group-hover:text-white">{feature.title}</h3>
            <p className="text-gray-600 group-hover:text-blue-100">{feature.description}</p>
          </div>
        ))}
      </div>

      {/* Animated Statistics */}
      <div className="mt-16 bg-white py-12 rounded-lg shadow-lg text-center">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="flex flex-col items-center">
            <h3 className="text-5xl font-bold text-blue-500">
              <CountUp end={50} duration={2} />+
            </h3>
            <p className="mt-2 text-lg text-gray-600">Global Partners</p>
          </div>
          <div className="flex flex-col items-center">
            <h3 className="text-5xl font-bold text-blue-500">
              <CountUp end={10} duration={2} />+
            </h3>
            <p className="mt-2 text-lg text-gray-600">Years of Experience</p>
          </div>
          <div className="flex flex-col items-center">
            <h3 className="text-5xl font-bold text-blue-500">
              <CountUp end={500} duration={2} />+
            </h3>
            <p className="mt-2 text-lg text-gray-600">Trade Volume</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;


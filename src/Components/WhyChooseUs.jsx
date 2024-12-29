

// import React from "react";
// import CountUp from "react-countup";
// import { FaGlobe, FaLeaf, FaHandshake, FaUsers } from "react-icons/fa";

// const WhyChooseUs = () => {
//   const features = [
//     {
//       icon: <FaGlobe className="text-[#1a204b] text-6xl mb-6" />,
//       title: "Global Reach",
//       description: "Expanding networks and partnerships across all continents.",
//     },
//     {
//       icon: <FaLeaf className="text-green-500 text-6xl mb-6" />,
//       title: "Sustainability",
//       description: "Commitment to sustainable and ethical business practices.",
//     },
//     {
//       icon: <FaHandshake className="text-yellow-500 text-6xl mb-6" />,
//       title: "Trusted Partners",
//       description: "Collaborating with reputable organizations worldwide.",
//     },
//     {
//       icon: <FaUsers className="text-purple-500 text-6xl mb-6" />,
//       title: "Experienced Team",
//       description: "A collective of seasoned professionals driving innovation.",
//     },
//   ];

//   return (
//     <section id="why-choose-us" className="py-20 bg-gradient-to-b from-blue-100 to-blue-50">
//       <div className="text-center mb-12">
//         <h2 className="text-4xl font-extrabold text-gray-800">Why Choose Us</h2>
//         <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
//           Discover the unique benefits of partnering with us for your trading, advisory, and brokering needs. Here's what sets us apart.
//         </p>
//       </div>

//       {/* Features Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
//         {features.map((feature, index) => (
//           <div
//             key={index}
//             className="group bg-white rounded-lg shadow-lg p-8 flex flex-col items-center text-center hover:bg-blue-500 hover:text-white transition duration-300 transform hover:-translate-y-2"
//           >
//             {feature.icon}
//             <h3 className="text-2xl font-semibold mb-3 group-hover:text-white">{feature.title}</h3>
//             <p className="text-gray-600 group-hover:text-blue-100">{feature.description}</p>
//           </div>
//         ))}
//       </div>

//       {/* Animated Statistics */}
//       <div className="mt-16 bg-white py-12 rounded-lg shadow-lg text-center">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
//           <div className="flex flex-col items-center">
//             <h3 className="text-5xl font-bold text-blue-500">
//               <CountUp end={50} duration={2} />+
//             </h3>
//             <p className="mt-2 text-lg text-gray-600">Global Partners</p>
//           </div>
//           <div className="flex flex-col items-center">
//             <h3 className="text-5xl font-bold text-blue-500">
//               <CountUp end={10} duration={2} />+
//             </h3>
//             <p className="mt-2 text-lg text-gray-600">Years of Experience</p>
//           </div>
//           <div className="flex flex-col items-center">
//             <h3 className="text-5xl font-bold text-blue-500">
//               <CountUp end={500} duration={2} />+
//             </h3>
//             <p className="mt-2 text-lg text-gray-600">Trade Volume</p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default WhyChooseUs;

import React from "react";
import CountUp from "react-countup";
import { FaGlobe, FaLeaf, FaHandshake, FaUsers } from "react-icons/fa";
import { motion } from "framer-motion"; // Import motion from framer-motion

const WhyChooseUs = () => {
  const features = [
    {
      icon: <FaGlobe className="text-blue-600 text-6xl mb-6" />,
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
    const sectionVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
    };
     const featureVariants = {
        hidden: { opacity: 0, y: 20 },
         visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut", delay: 0.2 } },
      };

    const counterVariants = {
        hidden: { opacity: 0, scale: 0.8 },
         visible: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: "easeOut" } },
    };

  return (
    <motion.section
        id="why-choose-us"
        className="py-20 bg-gradient-to-b from-blue-100 to-blue-50 relative overflow-hidden"
         initial="hidden"
         whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
    >

    {/* Background pattern */}
    <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-blue-100 opacity-10 pointer-events-none"></div>
      <div className="text-center mb-16 px-6">
          <h2 className="text-4xl font-extrabold text-gray-900 relative before:content-[''] before:block before:absolute before:-bottom-2 before:left-1/2 before:-translate-x-1/2 before:w-24 before:h-1 before:bg-blue-500">
              Why Choose Us
        </h2>
        <p className="mt-4 text-gray-700 max-w-3xl mx-auto leading-relaxed">
          Discover the unique benefits of partnering with us for your trading, advisory, and brokering needs. Here's what sets us apart.
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto px-6 lg:px-0">
        {features.map((feature, index) => (
             <motion.div
              key={index}
               className="group bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center text-center hover:bg-blue-600 hover:text-white transition duration-300 transform hover:-translate-y-2"
               variants={featureVariants}
              >
              {feature.icon}
            <h3 className="text-xl font-semibold mb-3 group-hover:text-white">{feature.title}</h3>
            <p className="text-gray-600 group-hover:text-blue-100 leading-relaxed">{feature.description}</p>
              </motion.div>
          ))}
      </div>

      {/* Animated Statistics */}
        <motion.div
          className="mt-16 bg-white py-12 rounded-2xl shadow-2xl text-center"
          variants={counterVariants}
        >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto px-6">
              <motion.div className="flex flex-col items-center"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.2, ease: "easeInOut" }}
              >
            <h3 className="text-5xl font-bold text-blue-600">
                  <CountUp end={50} duration={2} />+
                </h3>
            <p className="mt-2 text-lg text-gray-600">Global Partners</p>
            </motion.div>
                <motion.div className="flex flex-col items-center"
                 whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}>
            <h3 className="text-5xl font-bold text-blue-600">
                  <CountUp end={10} duration={2} />+
                </h3>
            <p className="mt-2 text-lg text-gray-600">Years of Experience</p>
            </motion.div>
                <motion.div className="flex flex-col items-center"
                 whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}>
            <h3 className="text-5xl font-bold text-blue-600">
                 <CountUp end={500} duration={2} />+
                </h3>
            <p className="mt-2 text-lg text-gray-600">Trade Volume</p>
              </motion.div>
        </div>
        </motion.div>
    </motion.section>
  );
};

export default WhyChooseUs;
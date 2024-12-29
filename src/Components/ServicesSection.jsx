

// import React from "react";
// import { FaChartLine, FaDollarSign, FaFileContract } from "react-icons/fa";
// import background from "../assets/images/bgimage.png";

// const services = [
//   {
//     icon: FaChartLine,
//     title: "Commodity Trading",
//     description:
//       "MyDeeds addresses the growing need for smarter trade by sourcing high-quality commodities and facilitating international trade, with a focus on soybeans, corn, wheat, barley, and sugar. The company offers competitive pricing and ensures quality delivery through a network of sourcing personnel and strong relationships with end-suppliers. Additionally, MyDeeds provides paymaster services to manage escrow accounts for global business transactions, ensuring funds are distributed according to contractual terms, all while maintaining a reasonable fee structure and a professional team for smooth transactions.",
//   },
//   {
//     icon: FaDollarSign,
//     title: "Trade Financing",
//     description:
//       "At MyDeeds, we address the working capital needs of importers, exporters, and logistics firms by facilitating access to capital through partnerships with premier funders. Our trade finance solutions include structuring Standby Letters of Credit (SBLC), Documentary Letters of Credit (DLC), and other financial instruments to support seamless international transactions.",
//   },
//   {
//     icon: FaFileContract,
//     title: "Consultancy & Contracts",
//     description:
//       "Our consultancy offers comprehensive services in international trade and market entry strategies. Additionally, MyDeeds provides contract services, including drafting, reviewing, and negotiating trade agreements, and securing financial instruments like SBLCs and escrow arrangements to ensure smooth, secure international transactions.",
//   },
// ];

// const ServicesSection = () => {
//   return (
//     <section
//       id="services"
//       className="py-20 bg-cover bg-center relative"
//       style={{
//         backgroundImage: `url(${background})`,
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//       }}
//     >
//       {/* Overlay */}
//       <div className="absolute inset-0 bg-black opacity-60"></div>

//       <div className="container relative mx-auto bg-white bg-opacity-80 py-12 px-6 lg:px-16 rounded-lg shadow-xl">
//         <h2 className="text-4xl font-extrabold text-center text-gray-900">
//           Our Core Services
//         </h2>
//         <p className="text-center text-gray-700 mt-4 mb-10 max-w-3xl mx-auto">
//           MyDeeds offers a unique suite of services tailored for global trade in
//           soft commodities, leveraging our expertise and professional networks
//           to deliver sustainable growth for our clients.
//         </p>

//         {/* Services */}
//         <div className="space-y-10 lg:space-y-14">
//           {services.map((service, index) => (
//             <div
//               key={index}
//               className="flex flex-col lg:flex-row items-center lg:items-start bg-gray-50 p-8 lg:p-12 rounded-lg shadow-md hover:shadow-xl transition-shadow"
//             >
//               <div className="text-blue-600 text-6xl lg:text-7xl flex-shrink-0">
//                 <service.icon />
//               </div>
//               <div className="lg:ml-8 mt-6 lg:mt-0 text-center lg:text-left">
//                 <h3 className="text-2xl font-bold text-gray-900">
//                   {service.title}
//                 </h3>
//                 <p className="mt-4 text-gray-700 leading-relaxed">
//                   {service.description}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ServicesSection;

import React from "react";
import { FaChartLine, FaDollarSign, FaFileContract } from "react-icons/fa";
import background from "../assets/images/bgimage.png";
import { motion } from "framer-motion"; // Import motion from framer-motion

const services = [
  {
    icon: FaChartLine,
    title: "Commodity Trading",
    description:
      "MyDeeds addresses the growing need for smarter trade by sourcing high-quality commodities and facilitating international trade, with a focus on soybeans, corn, wheat, barley, and sugar. The company offers competitive pricing and ensures quality delivery through a network of sourcing personnel and strong relationships with end-suppliers. Additionally, MyDeeds provides paymaster services to manage escrow accounts for global business transactions, ensuring funds are distributed according to contractual terms, all while maintaining a reasonable fee structure and a professional team for smooth transactions.",
  },
  {
    icon: FaDollarSign,
    title: "Trade Financing",
    description:
      "At MyDeeds, we address the working capital needs of importers, exporters, and logistics firms by facilitating access to capital through partnerships with premier funders. Our trade finance solutions include structuring Standby Letters of Credit (SBLC), Documentary Letters of Credit (DLC), and other financial instruments to support seamless international transactions.",
  },
  {
    icon: FaFileContract,
    title: "Consultancy & Contracts",
    description:
      "Our consultancy offers comprehensive services in international trade and market entry strategies. Additionally, MyDeeds provides contract services, including drafting, reviewing, and negotiating trade agreements, and securing financial instruments like SBLCs and escrow arrangements to ensure smooth, secure international transactions.",
  },
];

const ServicesSection = () => {
    const sectionVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 1, ease: "easeOut" } },
    };

    const serviceVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
    };
  return (
    <motion.section
      id="services"
      className="py-20 bg-cover bg-center relative"
      style={{
        backgroundImage: `url(${background})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
       initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={sectionVariants}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black opacity-70 "></div>

      <div className="container relative mx-auto bg-white bg-opacity-90 py-12 px-6 lg:px-16 rounded-2xl shadow-2xl">
        <h2 className="text-4xl font-extrabold text-center text-gray-900 relative before:content-[''] before:block before:absolute before:-bottom-2 before:left-1/2 before:-translate-x-1/2 before:w-24 before:h-1 before:bg-blue-500">
          Our Core Services
        </h2>
        <p className="text-center text-gray-700 mt-4 mb-12 max-w-3xl mx-auto leading-relaxed">
          MyDeeds offers a unique suite of services tailored for global trade in
          soft commodities, leveraging our expertise and professional networks
          to deliver sustainable growth for our clients.
        </p>

        {/* Services */}
        <div className="space-y-12 lg:space-y-16">
          {services.map((service, index) => (
              <motion.div
                  key={index}
                  className="flex flex-col lg:flex-row items-center lg:items-start bg-gray-50 p-8 lg:p-12 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300"
                   variants={serviceVariants}
              >
              <motion.div
                className="text-blue-600 text-6xl lg:text-7xl flex-shrink-0"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                <service.icon />
              </motion.div>
              <div className="lg:ml-10 mt-6 lg:mt-0 text-center lg:text-left">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {service.title}
                </h3>
                <p className="mt-2 text-gray-700 leading-relaxed">
                  {service.description}
                </p>
              </div>
              </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default ServicesSection;
// import React from "react";

// const services = [
//   { title: "Commodity Trading", description: "Trade grains and soft commodities across global markets." },
//   { title: "Trade Financing", description: "Customized financing solutions to meet trade needs." },
//   { title: "Brokering", description: "Connecting buyers and sellers across the globe." },
//   { title: "Consultancy & Contract Services", description: "Advisory and contractual services for international trade." },
// ];

// const ServicesSection = () => {
//   return (
//     <section id="services" className="py-20 bg-white">
//       <h2 className="text-3xl font-bold text-center">Our Core Services</h2>
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-10 max-w-5xl mx-auto">
//         {services.map((service, index) => (
//           <div key={index} className="bg-gray-100 p-6 rounded-lg shadow-md text-center">
//             <h3 className="text-xl font-semibold">{service.title}</h3>
//             <p className="mt-2">{service.description}</p>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default ServicesSection;

import React from "react";
import { FaChartLine, FaDollarSign, FaHandshake, FaFileContract } from "react-icons/fa";
import background from "../assets/images/bgimage.png"

const services = [
  { 
    icon: FaChartLine, 
    title: "Commodity Trading", 
    description: "MyDeeds addresses the growing need for smarter trade by sourcing high-quality commodities and facilitating international trade, with a focus on soybeans, corn, wheat, barley, and sugar. The company offers competitive pricing and ensures quality delivery through a network of sourcing personnel and strong relationships with end-suppliers. Additionally, MyDeeds provides paymaster services to manage escrow accounts for global business transactions, ensuring funds are distributed according to contractual terms, all while maintaining a reasonable fee structure and a professional team for smooth transactions." 
  },
  { 
    icon: FaDollarSign, 
    title: "Trade Financing", 
    description: "At MyDeeds, we address the working capital needs of importers, exporters, and logistics firms by facilitating access to capital through partnerships with premier funders. Our trade finance solutions include structuring Standby Letters of Credit (SBLC), Documentary Letters of Credit (DLC), and other financial instruments to support seamless international transactions." 
  },
  // { 
  
  //   icon: FaHandshake, 
  //   title: "Brokering", 
  //   description: "With a vast network of trusted buyers and suppliers globally, MyDeeds excels in brokering large-scale agri-commodity deals. We ensure smooth negotiations and optimal terms for both buyers and sellers while handling due diligence, regulatory compliance, and quality assurance for grains, soybeans, corn, and more." 
  // },
  { 
    icon: FaFileContract, 
    title: "Consultancy & Contracts", 
    description: "Our consultancy offers comprehensive services in international trade and market entry strategies. Additionally, MyDeeds provides contract services, including drafting, reviewing, and negotiating trade agreements, and securing financial instruments like SBLCs and escrow arrangements to ensure smooth, secure international transactions." 
  },
];

const ServicesSection = () => {
  return (
    // <section
    //   id="services"
    //   className="py-20 bg-cover bg-center relative"
    //   style={{ backgroundImage: "url('../assets/images/bgimage.png')" }}
    // >
      <section id="services" className="py-20 bg-cover bg-center relative"style={{ backgroundImage: `url(${background})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      {/* Overlay */}
      <div className="absolute inset-0 bg-black opacity-60"></div>

      <div className="container relative mx-auto bg-white bg-opacity-50 py-10 px-6 lg:px-20 rounded-lg shadow-lg">
        <h2 className="text-4xl font-bold text-center text-gray-800">Our Core Services</h2>
        <p className="text-center text-gray-700 mt-4 mb-10">
          MyDeeds offers a unique suite of services tailored for global trade in soft commodities, leveraging our expertise and professional networks to deliver sustainable growth for our clients.
        </p>

        {/* Services in a single column */}
        <div className="space-y-8 lg:space-y-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="flex flex-col lg:flex-row items-center lg:items-start bg-gray-50 p-6 lg:p-10 rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="text-blue-600 text-6xl lg:text-7xl flex-shrink-0">
                <service.icon />
              </div>
              <div className="lg:ml-8 mt-4 lg:mt-0 text-center lg:text-left">
                <h3 className="text-2xl font-semibold text-gray-800">{service.title}</h3>
                <p className="mt-3 text-gray-700 leading-relaxed">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

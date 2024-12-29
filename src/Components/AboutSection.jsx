// import aboutImage from '../assets/images/aboutImage.jpg'; // Add an image representing the company

// const AboutSection = () => {
//   return (
//     <section id="about" className="py-20 bg-gray-50">
//       <div className="container mx-auto flex flex-col md:flex-row items-center md:space-x-6 px-4">
//         <div className="md:w-1/2">
//           <h2 className="text-4xl font-bold text-gray-800">Who We Are</h2>
//           <p className="mt-4 text-gray-600">
//             MyDeeds is a boutique trading firm specializing in agri-commodities with expertise in grains, trade finance, and large-ticket deals. Empowering global trade through bespoke solutions and industry expertise.
//           </p>
//           <div className="md:w-[1/2] w-[702px] h-[486px] mt-8 md:mt-0">
//           <img src={aboutImage} alt="About MyDeeds" className="rounded-lg shadow-lg" />
//         </div>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default AboutSection;

// import React from "react";
// import aboutImage from "../assets/images/aboutImage.jpg";

// const AboutSection = () => {
//   return (
//     <section id="about" className="py-20 bg-gray-50">
//       <div className="container mx-auto flex flex-col md:flex-row items-center px-6 md:px-12 lg:px-20 space-y-8 md:space-y-0">
        
//         {/* Text Content */}
//         <div className="md:w-1/2 lg:pr-12">
//           <h2 className="text-4xl font-bold text-gray-800">Who We Are?</h2>
//           <p className="mt-6 text-lg text-gray-700 leading-relaxed">
//             We are a team of vibrant, professional individuals with the <span className="font-semibold">vision of an EAGLE</span> and the <span className="font-semibold">heart of a LION</span>. Together, we bring cutting-edge thinking and best practices to meet our clients' needs.
//           </p>
//           <p className="mt-4 text-lg text-gray-700 leading-relaxed">
//             Our seasoned professionals have a wealth of experience in trading commodities like grains, structuring trade finance, and brokering high-value deals, making us leaders in delivering integrated solutions for our clients.
//           </p>
//         </div>

//         {/* Image Content */}
//         <div className="md:w-1/2 flex justify-center">
//           <img
//             src={aboutImage}
//             alt="About MyDeeds"
//             className="rounded-lg shadow-lg "
//           />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutSection;

// import React from "react";
// import aboutImage from "../assets/images/aboutImage.jpg";

// const AboutSection = () => {
//   return (
//     <section id="about" className="py-20 bg-gray-50">
//       <div className="container mx-auto flex flex-col md:flex-row items-center px-6 md:px-12 lg:px-20 space-y-8 md:space-y-0">
        
//         {/* Text Content */}
//         <div className="md:w-1/2 lg:pr-12">
//           <h2 className="text-4xl font-extrabold text-gray-800 leading-tight mb-4">
//             Who We Are?
//           </h2>
//           <p className="text-lg text-gray-600 leading-relaxed mb-6">
//             We are a team of vibrant, professional individuals with the{" "}
//             <span className="font-semibold text-gray-900">vision of an EAGLE</span> and the{" "}
//             <span className="font-semibold text-gray-900">heart of a LION</span>. Together, we bring cutting-edge thinking and best practices to meet our clients' needs.
//           </p>
//           <p className="text-lg text-gray-600 leading-relaxed">
//             Our seasoned professionals have a wealth of experience in trading commodities like grains, structuring trade finance, and brokering high-value deals, making us leaders in delivering integrated solutions for our clients.
//           </p>
//         </div>

//         {/* Image Content */}
//         <div className="md:w-1/2 flex justify-center">
//           <img
//             src={aboutImage}
//             alt="About Our Team"
//             className="rounded-lg shadow-lg hover:scale-105 transition-transform duration-300 ease-in-out"
//           />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutSection;

import React from "react";
import aboutImage from "../assets/images/aboutImage.jpg";
import { motion } from "framer-motion"; // Import motion from framer-motion

const AboutSection = () => {
    const textVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
    };

  return (
    <section id="about" className="py-20 bg-gray-50 relative overflow-hidden">
        {/* Background pattern (optional, but adds a high end feel)*/}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-blue-100 opacity-15 pointer-events-none"></div>
      <div className="container mx-auto flex flex-col md:flex-row items-center px-6 md:px-12 lg:px-20 space-y-12 md:space-y-0">
          {/* Text Content */}
           <motion.div
            className="md:w-1/2 lg:pr-12 z-10"
             initial="hidden"
            whileInView="visible"
             viewport={{ once: true }}
             variants={textVariants}
          >
              <h2 className="text-4xl font-extrabold text-gray-900 leading-tight mb-6 relative before:content-[''] before:block before:absolute before:-bottom-2 before:left-0 before:w-16 before:h-1 before:bg-blue-500">
                Our Identity
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
            We are a collective of dynamic professionals driven by a bold{" "}
                <span className="font-semibold text-blue-600">vision of an EAGLE</span> and the unwavering{" "}
                <span className="font-semibold text-blue-600">spirit of a LION</span>. Together, we pioneer innovation and best-in-class solutions tailored to our clients' unique needs.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
                Our seasoned experts offer unmatched experience in global trade, specializing in commodities like grains, sophisticated trade finance structuring, and high-value brokering. We stand as industry leaders, delivering seamlessly integrated solutions that drive success for our partners.
            </p>
          </motion.div>


        {/* Image Content */}
        <div className="md:w-1/2 flex justify-center">
           <motion.div
            whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
            <img
            src={aboutImage}
              alt="About Our Team"
             className="rounded-2xl shadow-2xl  transition-transform duration-300 ease-in-out max-w-full h-auto object-cover"
             style={{ maxHeight: "450px" }}
          />
            </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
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

import React from "react";
import aboutImage from "../assets/images/aboutImage.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto flex flex-col md:flex-row items-center px-6 md:px-12 lg:px-20 space-y-8 md:space-y-0">
        
        {/* Text Content */}
        <div className="md:w-1/2 lg:pr-12">
          <h2 className="text-4xl font-bold text-gray-800">Who We Are?</h2>
          <p className="mt-6 text-lg text-gray-700 leading-relaxed">
            We are a team of vibrant, professional individuals with the <span className="font-semibold">vision of an EAGLE</span> and the <span className="font-semibold">heart of a LION</span>. Together, we bring cutting-edge thinking and best practices to meet our clients' needs.
          </p>
          <p className="mt-4 text-lg text-gray-700 leading-relaxed">
            Our seasoned professionals have a wealth of experience in trading commodities like grains, structuring trade finance, and brokering high-value deals, making us leaders in delivering integrated solutions for our clients.
          </p>
        </div>

        {/* Image Content */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={aboutImage}
            alt="About MyDeeds"
            className="rounded-lg shadow-lg "
          />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

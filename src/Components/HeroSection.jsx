// import React from "react";
// import background from "../assets/images/bg.jpg" // Add logo image here

// const HeroSection = () => {
//   return ( 
//     <section className=" h-[664px]" style={{ backgroundImage: `url(${background})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
//       <div className="flex flex-col items-center justify-center h-full bg-black bg-opacity-60 text-white px-4 text-center">
//         <h1 className="text-5xl font-bold items-center text-white">Bridging Worlds...</h1>
//         <p className="mt-4 text-lg max-w-md mx-auto">Your global partner for seamless trade execution and advisory services.</p>
//         <div className="mt-6 space-x-4">
//           <a href="#contact" className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full">Contact Us</a>
//           <a href="#services" className="bg-white hover:bg-gray-200 text-gray-900 px-6 py-3 rounded-full">Learn More</a>
//         </div>
//       </div>
//     </section>
//   );
// };


// export default HeroSection;
// const HeroSection = () => {
//   return (
//     <section className="relative  text-white" style={{ backgroundImage: `url(${background})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
//       <div className="flex flex-col items-center justify-center h-full bg-black bg-opacity-60 text-center px-4">
//         <h1 className="text-5xl font-bold">Bridging Worlds in Commodity Trading</h1>
//         <p className="mt-4 max-w-lg">Your global partner for seamless trade execution and advisory services.</p>
//         <div className="mt-6 flex space-x-4">
//           <a href="#contact" className="bg-blue-500 text-white px-6 py-3 rounded-full hover:bg-blue-600">Contact Us</a>
//           <a href="#services" className="border border-white px-6 py-3 rounded-full hover:bg-gray-200 hover:text-gray-800">Learn More</a>
//         </div>
//       </div>
//     </section>
//   );
// };

import React from "react";
import heroBg from "../assets/images/hero.png";

const HeroSection = () => (
  <section
    id="home"
    className="relative text-white bg-cover bg-center"
    style={{
      backgroundImage: `url(${heroBg})`,
      backgroundColor: "#0A2463",
      height: "813px",
    }}
  >
    {/* <div
      className="absolute inset-0"
      style={{
        background:
          "linear-gradient(30deg, rgba(10,36,99,0.85) 0%, rgba(30,58,138,0.55) 50%, rgba(30,40,50,0.15) 100%)",
      }}
    /> */}

    <div className="relative z-10 h-full flex items-center">
      <div className="px-6 md:ml-16 text-center md:text-left max-w-2xl mx-auto md:mx-0">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
          Powering Africa's Energy Future
        </h1>
        <p className="text-base sm:text-lg md:text-xl mb-8 leading-relaxed">
          Leading Nigerian oil and gas solutions provider delivering sustainable energy through innovation, safety, and engineering excellence. 90% indigenous workforce driving global standards.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center md:justify-start">
          <button className="bg-[#BC9C22] text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-900">
            Learn More
          </button>
          <button className="bg-transparent border border-white text-white px-6 py-3 rounded-lg shadow-md hover:bg-white hover:text-[#228B22]">
            Contact Us
          </button>
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
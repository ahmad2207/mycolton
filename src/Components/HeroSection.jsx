import React from "react";
import background from "../assets/images/bg.jpg" // Add logo image here

const HeroSection = () => {
  return ( 
    <section className=" h-[664px]" style={{ backgroundImage: `url(${background})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="flex flex-col items-center justify-center h-full bg-black bg-opacity-60 text-white px-4 text-center">
        <h1 className="text-5xl font-bold items-center text-white">Bridging Worlds in Commodity Trading</h1>
        <p className="mt-4 text-lg max-w-md mx-auto">Your global partner for seamless trade execution and advisory services.</p>
        <div className="mt-6 space-x-4">
          <a href="#contact" className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full">Contact Us</a>
          <a href="#services" className="bg-white hover:bg-gray-200 text-gray-900 px-6 py-3 rounded-full">Learn More</a>
        </div>
      </div>
    </section>
  );
};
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

export default HeroSection;

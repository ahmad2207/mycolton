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

import React, { useState, useEffect } from "react";

// Import multiple background imagespm
import bg1 from "../assets/images/bg.jpg";
import bg2 from "../assets/images/bg2.png";
import bg3 from "../assets/images/bg3.png";

const HeroSection = () => {
  const backgrounds = [bg1, bg2, bg3]; // Array of background images
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Automatically change the background every 5 seconds
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % backgrounds.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, [backgrounds.length]);

  return (
    <section
      className="relative h-[664px] transition-all duration-1000"
      style={{
        backgroundImage: `url(${backgrounds[currentIndex]})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="flex flex-col items-center justify-center h-full bg-black bg-opacity-60 text-center px-4 text-white">
        <h1 className="text-5xl font-bold">Bridging Worlds...</h1>
        <p className="mt-4 text-lg max-w-md mx-auto">
          Your global partner for seamless trade execution and advisory services.
        </p>
        <div className="mt-6 space-x-4">
          <a href="#contact" className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full">
            Contact Us
          </a>
          <a href="#services" className="bg-white hover:bg-gray-200 text-gray-900 px-6 py-3 rounded-full">
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;


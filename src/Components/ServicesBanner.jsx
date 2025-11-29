import React from "react";
import aboutBg from "../assets/images/bg2.png";

const ServicesBanner = () => {
  return (
    <section
      className="relative w-full h-[593px] bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${aboutBg})` }}
    >
      <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
        Services
      </h1>
    </section>
  );
};

export default ServicesBanner;
import React from "react";
import background2 from "../assets/images/serv1.png";

import {
  BadgeCheck,
  Shield,
  Lightbulb,
  Award,
  Leaf,
  Handshake
} from "lucide-react";

const value = [
  {
    icon: <Shield />,
    title: "Integrity",
    desc: "Transparency and honesty in all our operations and partnerships",
    bg: "bg-[#D4AF37]"
  },
  {
    icon: <BadgeCheck />,
    title: "Safety",
    desc: "Zero Harm culture protecting our people and environment",
    bg: "bg-[#D4AF37]"
  },
  {
    icon: <Lightbulb />,
    title: "Innovation",
    desc: "Technology-driven problem solving and continuous improvement",
    bg: "bg-[#D4AF37]"
  },
  {
    icon: <Award />,
    title: "Excellence",
    desc: "Precision, quality, and world-class standards in delivery",
    bg: "bg-[#D4AF37]"
  },
  {
    icon: <Leaf />,
    title: "Sustainability",
    desc: "Environmental responsibility and future-focused solutions",
    bg: "bg-[#D4AF37]"
  },
  {
    icon: <Handshake />,
    title: "Partnership",
    desc: "Collaboration, trust, and mutual growth with stakeholders",
    bg: "bg-[#D4AF37]"
  }
];

const CoreValues = () => {
  return (
    <section
      className="relative bg-cover bg-center py-16 px-6"
      style={{
        backgroundImage: `url(${background2})` // <- Replace with your image path
      }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-[#031b33]/70 backdrop-blur-sm"></div>

      {/* Main content */}
      <div className="relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-10 text-white">
          <h2 className="text-3xl font-bold mb-4 text-[#D4AF37]">Our Core Values</h2>
          <p className="text-l font-bold mb-4">What Drives Us Forward</p>
          <p className="text-white/90 text-base">
            Our values shape every decision, project, and partnership we undertake
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {value.map((value, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/20 text-center"
            >
              <div className="flex flex-col items-center">
                <div className={`${value.bg} text-white rounded-full p-4 mb-4`}>
                  <div className="text-xl">{value.icon}</div>
                </div>
                <h3 className="text-lg font-semibold text-white mb-1">{value.title}</h3>
                <p className="text-sm text-white/80">{value.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreValues;

import React from "react";
import testimonial1 from "../assets/images/team1.png";
import testimonial2 from "../assets/images/team2.png";
import testimonial3 from "../assets/images/team3.png";
import testimonial4 from "../assets/images/team4.png";
import testimonial5 from "../assets/images/team5.png";
import testimonial6 from "../assets/images/team6.png";

const teamMembers = [
  {
    name: "Dr. Collins Balogun",
    // title: "Founder/ Principal Consultant",
    image: testimonial1,
    description:
      "Expert in construction, manufacturing, and sustainable development with strategic leadership across multiple sectors",
  },
  {
    name: "Engr. Asanimo Omezi",
    image: testimonial2,
    description:
      "30+ years in marketing, sales management, and operational excellence driving business growth",
  },
  {
    name: "Mr. Kehinde L. Omirinde",
    image: testimonial3,
    description:
      "24+ years in structured finance, oil & gas treasury, and multinational risk governance",
  },
  {
    name: "Mrs. Elvira Salleras",
    image: testimonial4,
    description:
      "Commercial and family lawyer, mediator, and governance expert with institutional leadership",
  },
  {
    name: "Dr. Olabode A. Ajulo",
    image: testimonial5,
    description:
      "ACCA member, co-founder of Colton Group, champion of manufacturing innovation in West Africa",
  },
  {
    name: "Dr. Babangida Y. Kure",
    image: testimonial6,
    description:
      "Academic, investor, co-founder of Abuja Angels Network, EU/World Bank project leader",
  },
];

const TeamSection = () => {
  return (
    <section className="bg-[#F8F5FB] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-20">
            <p className="text-[#D4AF37] font-bold text-lg mb-4">Leadership Team</p>
          <h2 className="text-4xl font-extrabold  mb-4">
            Visionary Leaders Driving Excellence
          </h2>
          <p className=" max-w-2xl mx-auto text-lg">
            Decades of combined expertise in energy, finance, strategy, and innovation
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-xl p-8 text-center transform transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="relative w-32 h-32 mx-auto mb-6">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover rounded-full border-4 border-[#FFC843] transition-transform duration-300 hover:scale-105"
                />
              </div>
              <h4 className="text-2xl font-bold  mb-1">
                {member.name}
              </h4>
              {/* <p className="text-[#FFC843] font-semibold mb-3 uppercase text-sm tracking-wide">
                {member.title}
              </p> */}
              <p className="text-sm text-base leading-relaxed">
                {member.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;

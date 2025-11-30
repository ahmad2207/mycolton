import React from "react";
import prog1 from "../assets/images/ser1.png"; 
import prog2 from "../assets/images/ser2.png";
import prog3 from "../assets/images/serv1.png";
import prog4 from "../assets/images/ser3.png";
import prog5 from "../assets/images/serv7.png";
import prog6 from "../assets/images/serv5.png";
import prog7 from "../assets/images/serv6.png";
import prog8 from "../assets/images/serv2.png";
import prog9 from "../assets/images/serv8.png";

const programs = [
  {
    img: prog1,
    title: "Upstream Exploration",
    desc: "2D & 3D seismic acquisition, well design, directional drilling, reservoir modeling, and production optimization",
    link: "/services#upstream",
  },
  {
    img: prog2,
    title: "Midstream Operations",
    desc: "Crude oil processing, pipeline development, transportation infrastructure, and gas processing aligned with Decade of Gas.",
    link: "/services#midstream",
  },
  {
    img: prog3,
    title: "Technical Capabilities",
    desc: "Modern engineering equipment, OEM partnerships, data-driven operations, R&D, and petroleum engineering innovation.",
    link: "/services#technical",
  },
  {
    img: prog4,
    title: "Health Safety & Environment",
    desc: "We prioritise 'Zero Harm' and environmental responsibility, complying with ISO standards and fostering a “Zero Incident” culture.",
    link: "/services#hse",
  },
  {
    img: prog5,
    title: "Quality Assurance",
    desc: "Quality management ensures projects meet specifications, standards, and compliance through audits, training, and feedback.",
    link: "/services#quality",
  },
  {
    img: prog6,
    title: "Local Content Development",
    desc: "Employing over 90% Nigerian professionals, prioritizing local vendors, and offering a Local Content Training Program.",
    link: "/services#local-content",
  },
  {
    img: prog7,
    title: "Corporate Social Responsibilty",
    desc: "Investing in communities through education, health, infrastructure, and environmental initiatives.",
    link: "/services#csr",
  },
  {
    img: prog8,
    title: "Strategic Partnership",
    desc: "Partnerships with technology providers and operators supporting energy transition and project expansion.",
    link: "/services#strategic-partnership",
  },
  {
    img: prog9,
    title: "Regulatory Compliance",
    desc: "MyColton adheres to regulations and pursues certifications to lead Africa's energy revolution.",
    link: "/services#regulatory",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="bg-white py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold">BUSINESS AREAS & SERVICES</h2>
        <h3 className="text-xl font-bold text-[#BC9C22] mt-4">
          Comprehensive Energy Solutions
        </h3>
        <p className="max-w-3xl mx-auto text-center mt-4">
          From exploration to distribution, we deliver end-to-end oil and gas services
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mt-10">
        {programs.map((p, i) => (
          <article
            key={i}
            className={`bg-white rounded-lg shadow-xl overflow-hidden flex flex-col ${
              i >= 3 ? "md:col-span-2 lg:col-span-1 lg:mx-auto" : ""
            }`}
          >
            <img
              src={p.img}
              alt={p.title}
              className="h-44 w-full object-cover"
            />
            <div className="p-6 flex-1 flex flex-col text-center">
              <h3 className="text-lg font-semibold ">{p.title}</h3>
              <p className="text-sm mt-2 flex-1">{p.desc}</p>

              <a
                href={p.link}
                className="mt-4 inline-block px-4 py-2 border text-center border-[#031b33] text-[#031b33] font-semibold rounded-md hover:bg-[#031b33] hover:text-white transition"
              >
                Learn More
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;

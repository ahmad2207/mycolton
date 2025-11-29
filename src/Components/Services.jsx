import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";

import upstreamImg from "../assets/images/ser1.png";
import midstreamImg from "../assets/images/ser2.png";
import technicalImg from "../assets/images/serv1.png";
import hseImg from "../assets/images/ser3.png";
import qualityImg from "../assets/images/serv7.png";
import localImg from "../assets/images/serv5.png";
import csrImg from "../assets/images/serv6.png";
import partnershipImg from "../assets/images/serv2.png";
import regulatoryImg from "../assets/images/serv8.png";

const services = [
  {
    id: "upstream",
    title: "Upstream Exploration",
    img: upstreamImg,
    desc: `We engage in seismic exploration, well drilling, field development, and reservoir management. 
Our capabilities include:

• 2D and 3D seismic data acquisition and interpretation  
• Well design, directional drilling, and completion engineering  
• Reservoir modelling and production optimisation`,
  },
  {
    id: "midstream",
    title: "Midstream Operations",
    img: midstreamImg,
    desc: `Our midstream division focuses on crude oil and gas processing, transportation, and storage. 
We design and operate pipelines, flow stations, compression systems, and gas processing infrastructure aligned with the Decade of Gas Initiative.`,
  },
  {
    id: "technical",
    title: "Technical Capabilities",
    img: technicalImg,
    desc: `Our operations are supported by modern equipment and skilled manpower. We maintain a flexible service delivery structure capable of supporting onshore and offshore operations. Technical collaborations and OEM partnerships (to be finalized) enhance our capacity to deliver complex projects efficiently.

At MyColton Energy LTD, innovation is a core part of our value proposition. Our engineering and technical teams are trained to handle complex operations, applying data-driven methods and automation tools that ensure efficiency and safety.

We invest heavily in Research and Development (R&D) collaborating with local universities and international partners to improve drilling performance, enhance oil recovery, and develop low-emission technologies. Our goal is to build Nigeria's capacity for homegrown petroleum engineering solutions that compete globally.`,
  },
  {
    id: "hse",
    title: "Health Safety & Environment (HSE)",
    img: hseImg,
    desc: `MyColton Energies maintains a proactive HSE culture driven by the goal of 'Zero Harm'. Safety and environmental responsibility are integral to our operations. Our HSE management system is fully compliant with ISO 9001, ISO 14001, and ISO 45001 standards. We maintain a "Zero Incident" culture through continuous risk assessments, regular training, and safety audits.

Environmental stewardship remains central to our philosophy. We implement waste management, spill prevention, and emission control practices in all our projects. By adopting green energy technologies and supporting biodiversity preservation, we demonstrate a long-term commitment to sustainability and climate resilience.`,
  },
  {
    id: "quality",
    title: "Quality Assurance",
    img: qualityImg,
    desc: `Quality management is integral to our operations. Our QA/QC procedures ensure that every project meets client specifications, international standards, and regulatory compliance. Continuous improvement is achieved through internal audits, staff training, and customer feedback systems.`,
  },
  {
    id: "local-content",
    title: "Local Content Development",
    img: localImg,
    desc: `MyColton Energy LTD fully supports the Nigerian Oil and Gas Industry Content Development (NOGICD) Act. We are committed to capacity building, employing Nigerian professionals, and prioritizing indigenous vendors. Our long-term plan includes technology transfer initiatives and partnerships with local educational institutions.
In alignment with the NOGICD Act, MyColton Energy prioritizes the recruitment, training, and retention of Nigerian professionals. Over 90% of our workforce is indigenous, and we maintain partnerships with local suppliers and service providers to enhance domestic capacity.
We operate a Local Content Training Program that provides young Nigerian engineers and technicians with hands-on exposure to oilfield operations, plant management, and project execution. This initiative not only builds industry competence but also reduces dependence on foreign technical support.`,
  },
  {
    id: "csr",
    title: "Corporate Social Responsibility",
    img: csrImg,
    desc: `Beyond operations, we are dedicated to improving the lives of people in our host communities. Our CSR philosophy centres around empowerment and sustainability. We focus on education, health, environmental protection, and youth development in host communities. We also encourage employee participation in volunteer programs. Our CSR programs focus on:
• Education: Scholarships and vocational training for local youth.
• Healthcare: Support for community clinics and health awareness programs.
• Infrastructure: Rehabilitation of roads, schools, and water facilities.
• Environment: Tree planting, waste recycling, and clean-up campaigns.
We believe that meaningful engagement with host communities fosters peace, productivity, and shared prosperity, which are essential ingredients for sustainable energy development.`,
  },
  {
    id: "strategic-partnership",
    title: "Strategic Partnership",
    img: partnershipImg,
    desc: `MyColton maintains strategic relationships with international technology providers, OEMs, and local operators to strengthen service delivery and expand project scope. These partnerships ensure access to modern technologies and best practices in the industry.
As part of our long-term growth plan, we are pursuing equity participation in marginal fields and developing modular refineries to support Nigeria’s refining objectives. We also plan to diversify into renewable energy, including solar-powered mini-grids and biofuel production in alignment with the country’s energy transition roadmap.
Financially, the company maintains a stable capital base, supported by equity investors and strategic funding institutions. Through sound governance and transparent reporting, we continue to build investor confidence and long-term credibility.`,
  },
  {
    id: "regulatory",
    title: "Regulatory Compliance",
    img: regulatoryImg,
    desc: `MyColton Energy LTD complies with all Nigerian corporate regulations and industry laws. Although some certifications are in progress (DPR/NUPRC, NIPEX, NCDMB), the company adheres strictly to national standards and ethical business practices in preparation for full registration.
MyColton stands as a symbol of Nigerian ingenuity, resilience, and progress in the energy sector. With a strong operational foundation, skilled workforce, and unwavering commitment to excellence, we are well-positioned to support the Federal Government’s ambition of transforming Nigeria into an energy powerhouse for Africa.
Our focus on innovation, sustainability, and local content places us at the forefront of Africa’s next energy revolution powering industries, empowering communities, and shaping the future of energy.`,
  },
];

const Services = () => {
    const { hash } = useLocation();

  // ⭐ ENABLE SMOOTH SCROLL TO SECTION
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace("#", ""));
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 120);
      }
    }
  }, [hash]);
  return (
    <div className="bg-white pb-20">

      {/* CONTENT SECTIONS */}
      <div className="max-w-5xl mx-auto px-6 mt-16 space-y-20">
        {services.map((service) => (
          <section
            key={service.id}
            id={service.id}
            className="scroll-mt-24"
          >
            <div className="bg-white shadow rounded-lg overflow-hidden">
              
              {/* IMAGE (Top – matches card UI) */}
              <img
                src={service.img}
                alt={service.title}
                className="w-full h-56 md:h-72 object-cover"
              />

              {/* TEXT */}
              <div className="p-6 md:p-8">
                <h2 className="text-2xl font-bold text-[#031B33] text-center">
                  {service.title}
                </h2>

                <p className="mt-4 text-gray-700 whitespace-pre-line leading-relaxed text-center md:text-left">
                  {service.desc}
                </p>
              </div>

            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default Services;

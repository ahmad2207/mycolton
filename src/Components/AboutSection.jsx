// src/components/AboutUs.jsx
import React from "react";
import { Target, Flag, Users } from "lucide-react";
import AboutImg from "../assets/images/about.png";

export default function AboutUs() {
  return (
    <section className="px-6 md:px-20 py-12">
      {/* Full-width header */}
      <header className="max-w-5xl mx-auto mb-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-primary">About Us</h2>
      </header>

      {/* Grid: left = text + vision/mission stacked, right = image */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* LEFT — TEXT */}
        <div className="flex flex-col gap-6">
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              MyColton Energy LTD operates as a trading name under the registered
              legal entity Onyx Experts Nigeria Limited. Incorporated in 2013,
              the company has evolved into a trusted and innovative energy
              solutions provider focusing on the oil and gas sector.
            </p>

            <p>
              MyColton Energy LTD is a leading provider of oil and gas exploration
              and petroleum engineering research services. We combine cutting-edge
              technology, rigorous R&amp;D, and industry best practices to deliver
              comprehensive solutions—from geophysical surveys to final well
              construction and testing.
            </p>

            <p>
              As a Nigerian indigenous oil and gas service company, we deliver
              end-to-end solutions across upstream segments with a focus on
              efficiency, safety, and environmental responsibility.
            </p>
          </div>

          {/* Vision & Mission stacked vertically with icons on top */}
          <div className="mt-6 flex flex-col gap-4">
            <Card
              icon={<Target size={24} />}
              title="Our Vision"
              text="To become a trusted leader in Africa's energy sector recognised for operational excellence, innovation, and social responsibility."
            />

            <Card
              icon={<Flag size={24} />}
              title="Our Mission"
              text="To deliver sustainable energy solutions through innovation, safety, and excellence—optimising resource recovery, reducing operational risk, and upholding environmental stewardship."
            />
          </div>
        </div>

        {/* RIGHT — IMAGE */}
        <div className="w-full">
          <img
            src={AboutImg}
            alt="MyColton Energies team / operations"
            className="w-full h-96 md:h-[520px] object-cover rounded-2xl shadow-md"
          />
        </div>
      </div>
    </section>
  );
}

/* small card used for Vision/Mission */
function Card({ icon, title, text }) {
  return (
    <div className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm">
      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
        {icon}
      </div>

      <div className="flex-1">
        <h4 className="text-lg font-semibold text-primary">{title}</h4>
        <p className="mt-1 text-gray-600 leading-relaxed">{text}</p>
      </div>
    </div>
  );
}

// import React from "react";

// const ContactSection = () => {
//   return (
//     <section id="contact" className="py-20 bg-gray-800 text-white text-center">
//       <h2 className="text-3xl font-bold">Contact Us</h2>
//       <form className="mt-8 max-w-md mx-auto">
//         <input className="w-full mb-4 p-3 rounded" type="text" placeholder="Name" />
//         <input className="w-full mb-4 p-3 rounded" type="email" placeholder="Email" />
//         <textarea className="w-full mb-4 p-3 rounded" placeholder="Message" rows="4"></textarea>
//         <button className="w-full bg-blue-500 text-white py-2 rounded">Submit</button>
//       </form>
//       <address className="mt-8">
//         Berkeley Suite, 35 Berkeley Square, Mayfair, London, W1J 5BF, United Kingdom
//       </address>
//     </section>
//   );
// };

// export default ContactSection;

import React from "react";
import { FaMapMarkerAlt, FaEnvelope,  } from "react-icons/fa";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-gray-800 text-white">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">Contact Us</h2>
        <p className="text-gray-300 max-w-xl mx-auto">
          Reach out to us for inquiries, partnership opportunities, or assistance. Our team is here to help!
        </p>

        {/* Contact Form */}
        <form className="mt-10 max-w-lg mx-auto bg-gray-900 p-8 rounded-lg shadow-lg">
          <div className="space-y-4">
            <input
              className="w-full p-3 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="text"
              placeholder="Name"
            />
            <input
              className="w-full p-3 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="email"
              placeholder="Email"
            />
            <textarea
              className="w-full p-3 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Message"
              rows="4"
            ></textarea>
            <button className="w-full py-3 mt-4 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-lg transition duration-300">
              Submit
            </button>
          </div>
        </form>

        {/* Addresses */}
        <div className="mt-16 grid gap-10 lg:grid-cols-2 text-left max-w-4xl mx-auto">
          {/* London Office */}
          <div className="bg-gray-700 p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold mb-3">London Office</h3>
            <div className="flex items-center text-gray-300 mb-2">
              <FaMapMarkerAlt className="mr-3" />
              <p>Berkeley Suite, 35 Berkeley Square, Mayfair, London, W1J 5BF, United Kingdom</p>
            </div>
            <div className="flex items-center text-gray-300">
              <FaEnvelope className="mr-3" />
              <a href="mailto:info@mydeeds.co.uk" className="hover:underline">
                info@mydeeds.co.uk
              </a>
            </div>
          </div>

          {/* Abuja Office */}
          <div className="bg-gray-700 p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold mb-3">Abuja Office</h3>
            <div className="flex items-center text-gray-300 mb-2">
              <FaMapMarkerAlt className="mr-3" />
              <p>No. 90 Ademola Adetokunbo Crescent, Wuse 2, Abuja FCT, Nigeria</p>
            </div>
            <div className="flex items-center text-gray-300">
              <FaEnvelope className="mr-3" />
              <a href="mailto:info@mydeeds.co.uk" className="hover:underline">
                info@mydeeds.co.uk
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;


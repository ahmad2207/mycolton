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

// import React from "react";
// import { FaMapMarkerAlt, FaEnvelope,  } from "react-icons/fa";

// const ContactSection = () => {
//   return (
//     <section id="contact" className="py-20 bg-gray-800 text-white">
//       <div className="container mx-auto text-center">
//         <h2 className="text-4xl font-bold mb-4">Contact Us</h2>
//         <p className="text-gray-300 max-w-xl mx-auto">
//           Reach out to us for inquiries, partnership opportunities, or assistance. Our team is here to help!
//         </p>

//         {/* Contact Form */}
//         <form className="mt-10 max-w-lg mx-auto bg-gray-900 p-8 rounded-lg shadow-lg">
//           <div className="space-y-4">
//             <input
//               className="w-full p-3 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
//               type="text"
//               placeholder="Name"
//             />
//             <input
//               className="w-full p-3 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
//               type="email"
//               placeholder="Email"
//             />
//             <textarea
//               className="w-full p-3 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
//               placeholder="Message"
//               rows="4"
//             ></textarea>
//             <button className="w-full py-3 mt-4 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-lg transition duration-300">
//               Submit
//             </button>
//           </div>
//         </form>

//         {/* Addresses */}
//         <div className="mt-16 grid gap-10 lg:grid-cols-2 text-left max-w-4xl mx-auto">
//           {/* London Office */}
//           <div className="bg-gray-700 p-6 rounded-lg shadow-lg">
//             <h3 className="text-2xl font-bold mb-3">London Office</h3>
//             <div className="flex items-center text-gray-300 mb-2">
//               <FaMapMarkerAlt className="mr-3" />
//               <p>Berkeley Suite, 35 Berkeley Square, Mayfair, London, W1J 5BF, United Kingdom</p>
//             </div>
//             <div className="flex items-center text-gray-300">
//               <FaEnvelope className="mr-3" />
//               <a href="mailto:info@mydeeds.co.uk" className="hover:underline">
//                 info@mydeeds.co.uk
//               </a>
//             </div>
//           </div>

//           {/* Abuja Office */}
//           <div className="bg-gray-700 p-6 rounded-lg shadow-lg">
//             <h3 className="text-2xl font-bold mb-3">Abuja Office</h3>
//             <div className="flex items-center text-gray-300 mb-2">
//               <FaMapMarkerAlt className="mr-3" />
//               <p>No. 90 Ademola Adetokunbo Crescent, Wuse 2, Abuja FCT, Nigeria</p>
//             </div>
//             <div className="flex items-center text-gray-300">
//               <FaEnvelope className="mr-3" />
//               <a href="mailto:info@mydeeds.co.uk" className="hover:underline">
//                 info@mydeeds.co.uk
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ContactSection;

// import React from "react";
// import { FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";

// const ContactSection = () => {
//   return (
//     <section id="contact" className="py-20 bg-gray-900 text-white relative overflow-hidden">
//       {/* Background Decoration */}
//       <div className="absolute inset-0 bg-gradient-to-r from-gray-800 to-gray-900 opacity-90"></div>

//       <div className="relative container mx-auto text-center px-6 lg:px-20">
//         <h2 className="text-4xl font-extrabold mb-6">Contact Us</h2>
//         <p className="text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed">
//           Reach out to us for inquiries, partnership opportunities, or assistance. Our team is here to help!
//         </p>

//         {/* Contact Form */}
//         <form className="mt-10 max-w-lg mx-auto bg-gray-800 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
//           <div className="space-y-6">
//             <input
//               className="w-full p-4 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
//               type="text"
//               placeholder="Name"
//             />
//             <input
//               className="w-full p-4 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
//               type="email"
//               placeholder="Email"
//             />
//             <textarea
//               className="w-full p-4 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
//               placeholder="Message"
//               rows="5"
//             ></textarea>
//             <button
//               type="submit"
//               className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition duration-300"
//             >
//               Submit
//             </button>
//           </div>
//         </form>

//         {/* Contact Information */}
//         <div className="mt-16 grid gap-10 lg:grid-cols-2 text-left max-w-4xl mx-auto">
//           {/* London Office */}
//           <div className="bg-gray-800 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
//             <h3 className="text-2xl font-bold mb-4">London Office</h3>
//             <div className="flex items-start text-gray-300 mb-4">
//               <FaMapMarkerAlt className="mr-4 text-blue-500" />
//               <p>Berkeley Suite, 35 Berkeley Square, Mayfair, London, W1J 5BF, United Kingdom</p>
//             </div>
//             <div className="flex items-center text-gray-300">
//               <FaEnvelope className="mr-4 text-blue-500" />
//               <a href="mailto:info@mydeeds.co.uk" className="hover:underline">
//                 info@mydeeds.co.uk
//               </a>
//             </div>
//           </div>

//           {/* Abuja Office */}
//           <div className="bg-gray-800 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
//             <h3 className="text-2xl font-bold mb-4">Abuja Office</h3>
//             <div className="flex items-start text-gray-300 mb-4">
//               <FaMapMarkerAlt className="mr-4 text-blue-500" />
//               <p>No. 90 Ademola Adetokunbo Crescent, Wuse 2, Abuja FCT, Nigeria</p>
//             </div>
//             <div className="flex items-center text-gray-300">
//               <FaEnvelope className="mr-4 text-blue-500" />
//               <a href="mailto:info@mydeeds.co.uk" className="hover:underline">
//                 info@mydeeds.co.uk
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ContactSection;

import React, { useState } from "react";
import { FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";

const ContactSection = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form data:', formData);
        // Add your form submission logic here (e.g., API call)
        //  This code snippet will prevent the form from submitting and refresh the page.
    };
      const OfficeInfo = ({ title, address, email }) => (
    <div className="bg-gray-800 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
      <h3 className="text-2xl font-bold mb-4">{title}</h3>
      <div className="flex items-start text-gray-300 mb-4">
        <FaMapMarkerAlt className="mr-4 text-blue-500" />
        <p>{address}</p>
      </div>
      <div className="flex items-center text-gray-300">
        <FaEnvelope className="mr-4 text-blue-500" />
        <a href={`mailto:${email}`} className="hover:underline">
          {email}
        </a>
      </div>
    </div>
  );


  return (
    <section
      id="contact"
      className="py-20 bg-gray-900 text-white relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute inset-0 bg-gradient-to-r from-gray-800 to-gray-900 opacity-90"></div>

      <div className="relative container mx-auto text-center px-6 lg:px-20">
        <h2 className="text-4xl font-extrabold mb-6">Contact Us</h2>
        <p className="text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed">
          Reach out to us for inquiries, partnership opportunities, or assistance.
          Our team is here to help!
        </p>

        {/* Contact Form */}
        <form
          className="mt-10 max-w-lg mx-auto bg-gray-800 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
          onSubmit={handleSubmit}
        >
          <div className="space-y-4"> {/* Added spacing here */}
            <div>
              <label htmlFor="name" className="block text-left mb-1 text-gray-200">
                Name
              </label>
            <input
                className="w-full p-3 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                type="text"
                placeholder="Your name"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
             <div>
              <label htmlFor="email" className="block text-left mb-1 text-gray-200">
                 Email
              </label>
               <input
                className="w-full p-3 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                type="email"
                placeholder="Your email"
                id="email"
                name="email"
                value={formData.email}
                 onChange={handleChange}
                required
              />
             </div>
              <div>
                <label htmlFor="message" className="block text-left mb-1 text-gray-200">
                  Message
                  </label>
              <textarea
                className="w-full p-3 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Your message"
                rows="5"
                id="message"
                name="message"
                value={formData.message}
                 onChange={handleChange}
                  required
              ></textarea>
              </div>

            <button
                type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75"
           >
              Submit
            </button>
          </div>
        </form>

        {/* Contact Information */}
        <div className="mt-16 grid gap-10 lg:grid-cols-2 text-left max-w-4xl mx-auto">
          {/* London Office */}
          <OfficeInfo
            title="London Office"
            address="Berkeley Suite, 35 Berkeley Square, Mayfair, London, W1J 5BF, United Kingdom"
            email="info@mydeeds.co.uk"
          />

          {/* Abuja Office */}
          <OfficeInfo
            title="Abuja Office"
            address="No. 90 Ademola Adetokunbo Crescent, Wuse 2, Abuja FCT, Nigeria"
            email="info@mydeeds.co.uk"
          />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;



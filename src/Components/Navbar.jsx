// import React, { useState } from "react";
// import { Link } from "react-scroll";
// import mydeeds from "../assets/images/mydeeds.png"

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <header className='bg-#ff9900 text-white fixed top-0 left-0 right-0 bg-[#ffffff] shadow-lg'>
//       <div className="container mx-auto flex justify-between items-center p-4">
//         {/* Logo */}
//         <Link to="hero" smooth={true} duration={500} className="flex items-center space-x-2 cursor-pointer">
//           <img src={mydeeds} alt="MyDeeds Logo" className="h-10" />
//           <span className="text-xl font-bold text-gray-800">MyDeeds</span>
//         </Link>

//         {/* Menu button for mobile */}
//         <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-gray-800 focus:outline-none">
//           <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth="2"
//               d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
//             />
//           </svg>
//         </button>

//         {/* Links */}
//         <nav
//           className={`${
//             isOpen ? "block" : "hidden"
//           } md:flex md:items-center space-x-6 text-gray-800 font-semibold`}
//         >
//           <Link to="about" smooth={true} duration={500} className="cursor-pointer hover:text-blue-600">About</Link>
//           <Link to="services" smooth={true} duration={500} className="cursor-pointer hover:text-blue-600">Services</Link>
//           <Link to="products" smooth={true} duration={500} className="cursor-pointer hover:text-blue-600">Products</Link>
//           <Link to="why-choose-us" smooth={true} duration={500} className="cursor-pointer hover:text-blue-600">Why Choose Us</Link>
//           <Link to="contact" smooth={true} duration={500} className="cursor-pointer hover:text-blue-600">Contact</Link>
//         </nav>
//       </div>
//     </header>
//   );
// };

// export default Navbar;

// import React, { useState, useEffect } from "react";
// import { Link } from "react-scroll";
// import mydeeds from "../assets/images/mydeeds.png";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   // Change background color on scroll
//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 50);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <header
//       className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
//         scrolled ? "bg-[#ffffff] shadow-lg" : "bg-transparent"
//       }`}
//     >
//       <div className="container mx-auto flex justify-between items-center p-4">
//         {/* Logo */}
//         <Link to="hero" smooth={true} duration={500} className="flex items-center space-x-2 cursor-pointer">
//           <img src={mydeeds} alt="MyDeeds Logo" className="h-12" />
          
//         </Link>

//         {/* Mobile Menu Button */}
//         <button
//           onClick={() => setIsOpen(!isOpen)}
//           className="md:hidden text-white focus:outline-none"
//           aria-label="Toggle Menu"
//         >
//           <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth="2"
//               d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
//             />
//           </svg>
//         </button>

//         {/* Desktop and Mobile Links */}
//         <nav
//           className={`${
//             isOpen ? "block" : "hidden"
//           } absolute md:relative top-full left-0 w-full md:w-auto md:flex md:items-center bg-[#e19d29] md:bg-transparent space-y-4 md:space-y-0 md:space-x-8 text-white font-semibold md:text-gray-800 mt-4 md:mt-0`}
//         >
//           {["about", "services", "articles", "why-choose-us", "contact"].map((section, index) => (
//             <Link
//               key={index}
//               to={section}
//               smooth={true}
//               duration={500}
//               onClick={() => setIsOpen(false)} // Close menu on link click (for mobile)
//               className="block md:inline cursor-pointer hover:text-gray-200 hover:underline transition duration-300"
//             >
//               {section.replace("-", " ").replace(/\b\w/g, (char) => char.toUpperCase())}
//             </Link>
//           ))}
//         </nav>
//       </div>
//     </header>
//   );
// };

// export default Navbar;


import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { FaBars, FaTimes } from "react-icons/fa";
import mydeeds from "../assets/images/mydeeds.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Change navbar background on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#ffffff] shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex justify-between items-center p-4 md:px-10">
        {/* Logo */}
        <Link
          to="hero"
          smooth={true}
          duration={500}
          className="flex items-center space-x-2 cursor-pointer"
        >
          <img src={mydeeds} alt="MyDeeds Logo" className="h-10" />
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-gray-800 focus:outline-none md:hidden"
          aria-label="Toggle Menu"
        >
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>

        {/* Links for Desktop */}
        <nav className="hidden md:flex space-x-8 text-gray-800 font-semibold">
          {["about", "services", "articles", "why-choose-us", "contact"].map((section, index) => (
            <Link
              key={index}
              to={section}
              smooth={true}
              duration={500}
              className="cursor-pointer hover:text-gray-300"
            >
              {section.replace("-", " ").replace(/\b\w/g, (char) => char.toUpperCase())}
            </Link>
          ))}
        </nav>

        {/* Mobile Dropdown Menu */}
        {isOpen && (
          <div className="absolute top-16 left-0 w-full bg-[#ffffff] text-gray-700 py-4 shadow-lg md:hidden">
            <nav className="flex flex-col items-center space-y-4">
              {["about", "services", "articles", "why-choose-us", "contact"].map((section, index) => (
                <Link
                  key={index}
                  to={section}
                  smooth={true}
                  duration={500}
                  onClick={() => setIsOpen(false)} // Close menu on link click
                  className="cursor-pointer hover:text-gray-300"
                >
                  {section.replace("-", " ").replace(/\b\w/g, (char) => char.toUpperCase())}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;

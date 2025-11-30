


import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import mycoltonlogo from "../assets/images/mycolton.png";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = location.pathname === "/";
  const navTextColor = scrolled || !isHome ? "text-[#00000]" : "text-white";
  const navLinkClass = "hover:text-gray-500 transition-colors duration-200";

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled || !isHome ? "bg-white shadow-md" : "bg-transparent"
      } py-4 px-6 md:px-[80px]`}
    >
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <img src={mycoltonlogo} alt="MyColton Logo" className="h-[55px]" />
        </Link>

        {/* Center Nav Items */}
        <ul
          className={`hidden md:flex space-x-8 text-sm font-semibold ${navTextColor} mx-auto`}
        >
          <li>
            <Link
              to="/"
              className={`${navLinkClass} ${
                location.pathname === "/" ? "border-b-2 border-[#BC9C22] pb-1" : ""
              }`}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className={`${navLinkClass} ${
                location.pathname === "/about"
                  ? "border-b-2 border-[#BC9C22] pb-1"
                  : ""
              }`}
            >
              About Us
            </Link>
          </li>
          <li>
            <Link
              to="/services"
              className={`${navLinkClass} ${
                location.pathname === "/services"
                  ? "border-b-2 border-[#BC9C22] pb-1"
                  : ""
              }`}
            >
              Service
            </Link>
          </li>
          <li>
            <Link
              to="/team"
              className={`${navLinkClass} ${
                location.pathname === "/team"
                  ? "border-b-2 border-[#BC9C22] pb-1"
                  : ""
              }`}
            >
              Team
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className={`${navLinkClass} ${
                location.pathname === "/contact"
                  ? "border-b-2 border-[#BC9C22] pb-1"
                  : ""
              }`}
            >
              Contact
            </Link>
          </li>
        </ul>


        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[#BC9C22]"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className={`md:hidden flex flex-col items-start gap-4 mt-4 px-6 text-sm font-semibold ${navTextColor}`}
        >
          <Link to="/" onClick={() => setMenuOpen(false)} className={navLinkClass}>
            Home
          </Link>
          <Link to="/about" onClick={() => setMenuOpen(false)} className={navLinkClass}>
            About Us
          </Link>
          <Link to="/services" onClick={() => setMenuOpen(false)} className={navLinkClass}>
            Services
          </Link>
          <Link to="/team" onClick={() => setMenuOpen(false)} className={navLinkClass}>
            Team
          </Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)} className={navLinkClass}>
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
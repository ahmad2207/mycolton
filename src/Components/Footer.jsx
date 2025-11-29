import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaTiktok } from "react-icons/fa";

const Footer = () => (
  <footer className="bg-[#000000] text-gray-100 pt-16 pb-8 px-6">
    <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
      {/* Brand / Intro */}
      <div>
        <h2 className="text-3xl pb-4 text-white">MyColton</h2>
        <p className="max-w-xs text-gray-100 leading-relaxed">
          MyColton Energies operates as a trading name under the registered legal entity Onyx Experts Nigeria Limited.
        </p>
      </div>

      {/* Quick Links */}
      <div>
        <h3 className="text-lg font-semibold text-[#BC9C22] mb-4">Quick Links</h3>
        <ul className="space-y-2">
          {["Home", "About Us", "Projects", "Contact"].map((link, idx) => (
            <li
              key={idx}
              className="hover:text-black cursor-pointer transition-colors"
            >
              {link}
            </li>
          ))}
        </ul>
      </div>

      {/* Contact Info */}
      <div>
        <h3 className="text-lg font-semibold text-[#BC9C22] mb-4">Contact Info</h3>
        <p className="mb-2">info@mycoltonenergies.com</p>
        <p className="mb-2">RC No: 1153727</p>
        <p>(+234) 901 111 1111</p>
      </div>

      {/* Social Links */}
      <div>
        <h3 className="text-lg font-semibold text-[#BC9C22] mb-4">Follow Us</h3>
        <div className="flex gap-5">
          <a
            href=""
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="text-xl hover:text-black transition"
          >
            <FaFacebookF />
          </a>
          <a
            href=""
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            className="text-xl hover:text-black transition"
          >
            <FaTwitter />
          </a>
          <a
            href=""
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-xl hover:text-black transition"
          >
            <FaInstagram />
          </a>
        </div>
      </div>
    </div>

    {/* Divider */}
    <div className="border-t border-gray-200 mt-12 pt-6 text-center text-sm text-gray-200">
      © {new Date().getFullYear()} MyColton. All rights reserved.
    </div>
  </footer>
);

export default Footer;
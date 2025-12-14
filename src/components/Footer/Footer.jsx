import React from "react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaLocationArrow,
  FaMobileAlt,
  FaEnvelope,
} from "react-icons/fa";

const FooterLinks = [
  {
    title: "Home",
    link: "/#",
  },
  {
    title: "Vehicles",
    link: "/#vehicles",
  },
  {
    title: "About",
    link: "/#about",
  },
  {
    title: "Contact",
    link: "/#contact",
  },
];

const Footer = () => {
  return (
    <div className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-8 pb-12 border-b border-gray-800">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="font-bold text-white">PC</span>
              </div>
              <h3 className="text-xl font-bold">Professional Cabs</h3>
            </div>
            <p className="text-gray-400 text-sm">
              Premium car rental service for your every journey. Drive with confidence.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition duration-300">
                <FaFacebook className="text-xl" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition duration-300">
                <FaInstagram className="text-xl" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition duration-300">
                <FaLinkedin className="text-xl" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {FooterLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.link} className="text-gray-400 hover:text-blue-400 transition duration-300">
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition duration-300">Car Rental</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition duration-300">Airport Transfer</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition duration-300">Outstation Travel</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition duration-300">Corporate Services</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <FaLocationArrow className="text-blue-400 mt-1 flex-shrink-0" />
                <p className="text-gray-400">Hosur, TamilNadu, India</p>
              </div>
              <div className="flex items-center gap-3">
                <FaMobileAlt className="text-blue-400 flex-shrink-0" />
                <p className="text-gray-400">+91 9600128585</p>
              </div>
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-blue-400 flex-shrink-0" />
                <p className="text-gray-400"> professionalcabs22@gmail.com </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            &copy; 2024 Professional Cabs. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-blue-400 text-sm transition duration-300">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-blue-400 text-sm transition duration-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;

import React from "react";
import { FaPhone, FaMapMarkerAlt } from "react-icons/fa";

import { Navlinks } from "./Navbar";

const ResponsiveMenu = ({ showMenu }) => {
  return (
    <div
      className={`${
        showMenu ? "left-0" : "-left-[100%]"
      } fixed bottom-0 top-0 z-20 flex h-screen w-[75%] flex-col justify-between bg-white dark:bg-slate-950 dark:text-white px-6 pb-6 pt-16 text-black transition-all duration-200 md:hidden rounded-r-xl shadow-xl`}
    >
      <div className="space-y-6">
        {/* Mobile Navigation Links */}
        <nav>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Menu</h3>
          <ul className="space-y-3">
            <li>
              <a href="/" className="block px-4 py-2 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition duration-300">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="block px-4 py-2 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition duration-300">
                About Us
              </a>
            </li>
            <li>
              <a href="#contact" className="block px-4 py-2 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition duration-300">
                Contact
              </a>
            </li>
          </ul>
        </nav>

        {/* Contact Info */}
        <div className="border-t border-gray-200 dark:border-slate-800 pt-6">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Contact Info</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <FaPhone className="text-blue-600 dark:text-blue-400 flex-shrink-0" />
              <div>
                <p className="text-xs text-gray-600 dark:text-gray-400">Call Us</p>
                <p className="font-semibold text-gray-900 dark:text-white">+91 99407 33003</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-blue-600 dark:text-blue-400 flex-shrink-0" />
              <div>
                <p className="text-xs text-gray-600 dark:text-gray-400">Location</p>
                <p className="font-semibold text-gray-900 dark:text-white">TamilNadu, TN</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 dark:border-slate-800 pt-4">
        <p className="text-xs text-gray-600 dark:text-gray-400 text-center">
          &copy; 2024 Professional Cabs. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default ResponsiveMenu;

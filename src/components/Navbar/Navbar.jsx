import { useState } from "react";
import { BiSolidSun, BiSolidMoon } from "react-icons/bi";
import { HiMenuAlt3, HiMenuAlt1 } from "react-icons/hi";
import ResponsiveMenu from "./ResponsiveMenu";
import  image from "../../assets/logo.png";

export const Navlinks = [
  {
    id: 1,
    name: "HOME",
    link: "/",
  },
];

// eslint-disable-next-line react/prop-types
const Navbar = ({ theme, setTheme }) => {
  const [showMenu, setShowMenu] = useState(false);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  return (
    <div className="relative z-10 bg-white dark:bg-slate-950 dark:text-white duration-300 border-b border-gray-200 dark:border-slate-800 shadow-sm sticky top-0">
      <div className="container py-0 md:py-0">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo and Brand */}
          <a href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center overflow-hidden">
              <img 
                src={image} 
                alt="Professional Cabs Car Taxi Logo" 
                className="w-full h-full object-cover p-1.5"
              />
            </div>
            <div>
              <span className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">Professional Cabs</span>
              <p className="text-xs text-gray-600 dark:text-gray-400">Premium Car Rental</p>
            </div>
            
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <ul className="flex items-center gap-8">
              <li>
                <a
                  href="/"
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
                >
                  HOME
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
                >
                  ABOUT US
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
                >
                  VEHICLES
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
                >
                  CONTACT
                </a>
              </li>

              <li>
                <button className="ml-2 px-6 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors duration-300">
                  BOOK NOW
                </button>
              </li>

              {/* DarkMode toggle */}
              {/* <li className="ml-4 pl-4 border-l border-gray-300 dark:border-slate-700">
                {theme === "dark" ? (
                  <BiSolidSun
                    onClick={() => setTheme("light")}
                    className="text-xl cursor-pointer hover:text-yellow-400 transition-colors duration-300"
                  />
                ) : (
                  <BiSolidMoon
                    onClick={() => setTheme("dark")}
                    className="text-xl cursor-pointer hover:text-blue-600 transition-colors duration-300"
                  />
                )}
              </li> */}
            </ul>
          </nav>

          {/* Mobile view controls */}
          <div className="flex items-center gap-4 md:hidden">
            {/* Dark mode toggle */}
            {theme === "dark" ? (
              <BiSolidSun
                onClick={() => setTheme("light")}
                className="text-xl cursor-pointer hover:text-yellow-400 transition-colors duration-300"
              />
            ) : (
              <BiSolidMoon
                onClick={() => setTheme("dark")}
                className="text-xl cursor-pointer hover:text-blue-600 transition-colors duration-300"
              />
            )}
            {/* Mobile Hamburger icon */}
            {showMenu ? (
              <HiMenuAlt1
                onClick={toggleMenu}
                className="cursor-pointer transition-all text-2xl"
                size={30}
              />
            ) : (
              <HiMenuAlt3
                onClick={toggleMenu}
                className="cursor-pointer transition-all text-2xl"
                size={30}
              />
            )}
          </div>
        </div>
      </div>
      <ResponsiveMenu showMenu={showMenu} />
    </div>
  );
};

export default Navbar;

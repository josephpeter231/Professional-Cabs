import React from "react";
import { FaTag, FaLock, FaClock } from "react-icons/fa";

const skillsData = [
  {
    name: "Competitive Pricing",
    icon: (
      <FaTag className="text-5xl text-blue-600 group-hover:text-white duration-300" />
    ),
    link: "#",
    description: "Transparent pricing with no hidden charges. Best rates in the market.",
    aosDelay: "0",
  },
  {
    name: "Safe & Secure",
    icon: (
      <FaLock className="text-5xl text-blue-600 group-hover:text-white duration-300" />
    ),
    link: "#",
    description: "All vehicles are regularly maintained and fully insured for your peace of mind.",
    aosDelay: "500",
  },
  {
    name: "Quick Booking",
    icon: (
      <FaClock className="text-5xl text-blue-600 group-hover:text-white duration-300" />
    ),
    link: "#",
    description: "Simple and fast booking process. Get your car in minutes, not hours.",
    aosDelay: "1000",
  },
];

const Services = () => {
  return (
    <>
      <span id="about"></span>
      <div className="bg-gray-50 dark:bg-slate-950 dark:text-white py-20 sm:py-28">
        <div className="container">
          <div className="pb-16 text-center">
            <h1
              data-aos="fade-up"
              className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white"
            >
              Why Choose <span className="text-blue-600 dark:text-blue-400">Professional Cabs</span>
            </h1>
            <p data-aos="fade-up" data-aos-delay="200" className="text-gray-600 dark:text-gray-400 mt-4 text-lg max-w-2xl mx-auto">
              We provide exceptional car rental services with unbeatable advantages
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {skillsData.map((skill) => (
              <div
                key={skill.name}
                data-aos="fade-up"
                data-aos-delay={skill.aosDelay}
                className="group bg-white dark:bg-slate-900 rounded-xl shadow-lg hover:shadow-2xl p-8 transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-blue-100 dark:bg-slate-800 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                  {skill.icon}
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{skill.name}</h2>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Services;

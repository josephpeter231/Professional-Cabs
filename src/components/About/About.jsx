import React from "react";
import CarPng from "../../assets/car1.png";
import { FaCheck } from "react-icons/fa";

const About = () => {
  const features = [
    "Premium Fleet of Well-Maintained Vehicles",
    "24/7 Customer Support",
    "Competitive Pricing & Special Discounts",
    "Professional & Trained Drivers",
    "Transparent Booking Process",
    "Flexible Cancellation Policy",
  ];

  return (
    <div className="bg-white dark:bg-slate-950 dark:text-white py-20">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 place-items-center">
          {/* Image Section */}
          <div data-aos="fade-right" data-aos-duration="1500">
            <img
              src={CarPng}
              alt="Professional Cabs Vehicle"
              className="max-h-[400px] drop-shadow-lg rounded-xl"
            />
          </div>

          {/* Content Section */}
          <div className="space-y-8">
            <div>
              <h2 data-aos="fade-up" className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                About <span className="text-blue-600 dark:text-blue-400">Professional Cabs</span>
              </h2>
              <p data-aos="fade-up" data-aos-delay="200" className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                Welcome to Professional Cabs - your trusted partner for premium car rental services. With years of experience in the industry, we've built our reputation on providing exceptional vehicles and outstanding customer service.
              </p>
            </div>

            <div>
              <h3 data-aos="fade-up" data-aos-delay="300" className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Why Choose Us?
              </h3>
              <ul className="space-y-3">
                {features.map((feature, idx) => (
                  <li
                    key={idx}
                    data-aos="fade-up"
                    data-aos-delay={400 + idx * 100}
                    className="flex items-center gap-3"
                  >
                    <div className="w-5 h-5 bg-blue-600 dark:bg-blue-400 rounded-full flex items-center justify-center flex-shrink-0">
                      <FaCheck className="text-white text-sm" />
                    </div>
                    <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              data-aos="fade-up"
              data-aos-delay="1000"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition duration-300 shadow-lg hover:shadow-xl"
            >
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

import  { useEffect } from "react";
import carPng from "../../assets/car2.png";
// import yellowCar from "../../asset/car2.png";
import AOS from "aos";

const Hero = ({ theme }) => {
  useEffect(() => {
    AOS.refresh();
  });
  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:bg-gradient-to-br dark:from-slate-950 dark:to-slate-900 dark:text-white duration-300 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 dark:bg-blue-900/10 rounded-full -mr-48 -mt-48 opacity-50"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-100 dark:bg-blue-900/10 rounded-full -ml-40 -mb-40 opacity-50"></div>

      <div className="container min-h-[650px] flex items-center relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 place-items-center gap-8 w-full">
          {/* Left Content Section */}
          <div className="space-y-6 order-2 sm:order-1">
            <div data-aos="fade-up">
              <p className="text-blue-600 dark:text-blue-400 text-lg font-semibold tracking-wider">
                PREMIUM CAR RENTAL SERVICE
              </p>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mt-3 leading-tight">
                Rent Your Perfect <span className="text-blue-600 dark:text-blue-400">Car Today</span>
              </h1>
            </div>
            <p data-aos="fade-up" data-aos-delay="200" className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              Experience premium car rental services with Professional Cabs. Choose from our wide selection of vehicles and enjoy hassle-free bookings with competitive rates.
            </p>

            <div data-aos="fade-up" data-aos-delay="400" className="flex gap-4 pt-4">
              <button className="rounded-lg bg-blue-600 hover:bg-blue-700 transition duration-300 py-3 px-8 text-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-105">
                Browse Vehicles
              </button>
              <button className="rounded-lg border-2 border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400 hover:bg-blue-50 dark:hover:bg-slate-800 transition duration-300 py-3 px-8 font-semibold transform hover:scale-105">
                Learn More
              </button>
            </div>

            <div data-aos="fade-up" data-aos-delay="600" className="flex gap-8 pt-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-blue-100 dark:bg-slate-800 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 dark:text-blue-400 text-xl">✓</span>
                </div>
                <span className="text-gray-700 dark:text-gray-300">Available 24/7</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-blue-100 dark:bg-slate-800 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 dark:text-blue-400 text-xl">✓</span>
                </div>
                <span className="text-gray-700 dark:text-gray-300">Best Rates</span>
              </div>
            </div>
          </div>

          {/* Right Image Section */}
          <div
            data-aos="zoom-in"
            data-aos-duration="1500"
            className="order-1 sm:order-2 w-full flex justify-center items-center"
          >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100/50 to-blue-50/50 dark:from-slate-800/30 dark:to-slate-900/30 rounded-3xl shadow-2xl"></div>
              
              {/* Car Image */}
              <img
                src={carPng}
                alt="Premium Car Rental"
                className="relative z-10 w-full h-full object-contain p-8 drop-shadow-2xl hover:scale-105 transition-transform duration-500"
              />
              
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;

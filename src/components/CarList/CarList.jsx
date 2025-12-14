
import Car from "../../assets/green_car.png";
import Bike from "../../assets/bike.jpg";
import Auto from "../../assets/auto.jpg";
import { FaUsers, FaGasPump, FaSnowflake, FaStar } from "react-icons/fa";

const carList = [
  {
    name: "Economy Sedan",
    image: Car,
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    rating: 4.8,
    aosDelay: "0",
  },
  {
    name: "SUV Premium",
    image: Bike,
    seats: 7,
    transmission: "Automatic",
    fuel: "Diesel",
    rating: 4.9,
    aosDelay: "500",
  },
  {
    name: "Luxury Sedan",
    image: Auto,
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    rating: 5.0,
    aosDelay: "1000",
  },
];

const CarList = () => {
  return (
    <div className="bg-gray-50 dark:bg-slate-950 py-20">
      <div className="container">
        {/* Heading */}
        <div className="text-center mb-16">
          <h1
            data-aos="fade-up"
            className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4"
          >
            Our <span className="text-blue-600 dark:text-blue-400">Vehicle Fleet</span>
          </h1>
          <p data-aos="fade-up" data-aos-delay="200" className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Choose from our premium selection of well-maintained vehicles for every journey
          </p>
        </div>

        {/* Car listing */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-12">
          {carList.map((data) => (
            <div
              key={data.name}
              data-aos="fade-up"
              data-aos-delay={data.aosDelay}
              className="bg-white dark:bg-slate-900 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
            >
              {/* Image Section */}
              <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-slate-800 dark:to-slate-900 overflow-hidden">
                <img
                  src={data.image}
                  alt={data.name}
                  className="w-full h-full object-contain p-6 group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full flex items-center gap-1">
                  <FaStar className="text-yellow-300" />
                  <span className="font-semibold">{data.rating}</span>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{data.name}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Comfortable & Reliable</p>
                </div>

                {/* Features */}
                <div className="grid grid-cols-2 gap-3 py-4 border-y border-gray-200 dark:border-slate-700">
                  <div className="flex items-center gap-2">
                    <FaUsers className="text-blue-600 dark:text-blue-400" />
                    <span className="text-gray-700 dark:text-gray-300 text-sm">{data.seats} Seats</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaGasPump className="text-blue-600 dark:text-blue-400" />
                    <span className="text-gray-700 dark:text-gray-300 text-sm">{data.fuel}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaSnowflake className="text-blue-600 dark:text-blue-400" />
                    <span className="text-gray-700 dark:text-gray-300 text-sm">AC</span>
                  </div>
                  <div className="text-gray-700 dark:text-gray-300 text-sm">
                    {data.transmission}
                  </div>
                </div>

                {/* Price and Button */}
                <div className="flex items-center justify-between">
                  {/* <div> */}
                    {/* <p className="text-gray-600 dark:text-gray-400 text-sm">Price per day</p> */}
                    {/* <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">₹{data.price}</p> */}
                  {/* </div> */}
                  <button className="bg-blue-600 items-center hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition duration-300">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <p data-aos="fade-up" className="text-gray-600 dark:text-gray-400 mb-6">
            More vehicles available based on your needs
          </p>
          <button data-aos="fade-up" data-aos-delay="200" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition duration-300 shadow-lg hover:shadow-xl">
            View All Vehicles
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarList;

import React from "react";
import { FaStar } from "react-icons/fa";

const testimonialData = [
  {
    name: "Rajesh Kumar",
    designation: "Business Owner",
    image: "https://i.pravatar.cc/150?img=1",
    description: "Professional Cabs provided excellent service for our company travel. Highly recommended!",
    rating: 5,
    aosDelay: "0",
  },
  {
    name: "Priya Singh",
    designation: "Travel Blogger",
    image: "https://i.pravatar.cc/150?img=2",
    description: "Amazing fleet of cars and outstanding customer service. Made my road trip memorable!",
    rating: 5,
    aosDelay: "300",
  },
  {
    name: "Amit Patel",
    designation: "Corporate Executive",
    image: "https://i.pravatar.cc/150?img=3",
    description: "Best car rental service in town. Professional drivers and well-maintained vehicles.",
    rating: 5,
    aosDelay: "600",
  },
];

const Testimonial = () => {
  return (
    <>
      <span id="testimonials"></span>
      <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:bg-gradient-to-br dark:from-slate-950 dark:to-slate-900 dark:text-white py-20">
        <div className="container">
          {/* Header */}
          <div className="text-center pb-16">
            <h2 data-aos="fade-up" className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              What Our <span className="text-blue-600 dark:text-blue-400">Customers</span> Say
            </h2>
            <p data-aos="fade-up" data-aos-delay="200" className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
              Real experiences from our satisfied customers around the country
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonialData.map((testimonial) => (
              <div
                key={testimonial.name}
                data-aos="fade-up"
                data-aos-delay={testimonial.aosDelay}
                className="bg-white dark:bg-slate-900 rounded-xl shadow-lg hover:shadow-2xl p-8 transition-all duration-300 hover:-translate-y-2"
              >
                {/* Star Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed italic">
                  "{testimonial.description}"
                </p>

                {/* User Info */}
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.designation}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Testimonial;

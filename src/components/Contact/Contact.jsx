import React, { useState } from "react";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <>
      <span id="contact"></span>
      <div className="bg-gradient-to-br from-blue-50 to-gray-100 dark:bg-gradient-to-br dark:from-slate-950 dark:to-slate-900 dark:text-white py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h1 data-aos="fade-up" className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Get in <span className="text-blue-600 dark:text-blue-400">Touch</span>
            </h1>
            <p data-aos="fade-up" data-aos-delay="200" className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
              Have questions? We'd love to hear from you. Contact us for any inquiries about our services.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div data-aos="fade-right" className="space-y-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Contact Information</h2>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-14 h-14 bg-blue-100 dark:bg-slate-800 rounded-lg flex items-center justify-center">
                  <FaPhone className="text-blue-600 dark:text-blue-400 text-xl" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Phone</h3>
                  <p className="text-gray-600 dark:text-gray-400">+91 9600128585</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-14 h-14 bg-blue-100 dark:bg-slate-800 rounded-lg flex items-center justify-center">
                  <FaEnvelope className="text-blue-600 dark:text-blue-400 text-xl" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Email</h3>
                  <p className="text-gray-600 dark:text-gray-400">professionalcabs22@gmail.com </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-14 h-14 bg-blue-100 dark:bg-slate-800 rounded-lg flex items-center justify-center">
                  <FaMapMarkerAlt className="text-blue-600 dark:text-blue-400 text-xl" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Location</h3>
                  <p className="text-gray-600 dark:text-gray-400">Hosur, TamilNadu, India</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-14 h-14 bg-blue-100 dark:bg-slate-800 rounded-lg flex items-center justify-center">
                  <FaClock className="text-blue-600 dark:text-blue-400 text-xl" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Hours</h3>
                  <p className="text-gray-600 dark:text-gray-400">24/7 Available</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div data-aos="fade-left">
              <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 rounded-xl shadow-lg p-8 space-y-6">
                <div>
                  <label className="block text-gray-900 dark:text-white font-semibold mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-none focus:border-blue-600 transition duration-300"
                    placeholder="Your Name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-900 dark:text-white font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-none focus:border-blue-600 transition duration-300"
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-900 dark:text-white font-semibold mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-none focus:border-blue-600 transition duration-300"
                    placeholder="+91 9999999999"
                  />
                </div>

                <div>
                  <label className="block text-gray-900 dark:text-white font-semibold mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-none focus:border-blue-600 transition duration-300"
                    placeholder="Your message here..."
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-300 shadow-lg hover:shadow-xl"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;

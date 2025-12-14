import { useState } from "react";
import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import Services from "../components/Services/Services";
import CarList from "../components/CarList/CarList";
import Testimonial from "../components/Testimonial/Testimonial";
import Footer from "../components/Footer/Footer";
import Contact from "../components/Contact/Contact";

const Home = () => {
  const [theme, setTheme] = useState("light");

  const handleTheme = (theme) => {
    setTheme(theme);
    localStorage.setItem("theme", theme);
  };

  return (
    <div className={theme === "dark" ? "dark" : ""}>
      <Navbar theme={theme} setTheme={handleTheme} />
      <Hero theme={theme} />
      <About />
      <Services />
      <CarList />
      <Testimonial />
      <Contact />
      <Footer />
    </div>
  );
};

export default Home;

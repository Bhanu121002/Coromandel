import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import FeaturedPets from "./components/FeaturedPets";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import DevicePreview from "./components/DevicePreview";

function App() {
  const [device, setDevice] = useState("desktop");

  useEffect(() => {
  AOS.init({
    duration: 1000,
    once: true,
  });

  AOS.refresh();
}, []);

  return (
    <>
      <DevicePreview setDevice={setDevice} />

      <div className={`preview-window ${device}`}>
        <Navbar />
        <Hero />
        <About />
        <FeaturedPets />
        <Gallery />
        <Testimonials />
        <Contact />
        <Footer />
      </div>
    </>
  );
}

export default App;
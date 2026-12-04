import SmoothScroll from "/components/SmoothScroll";

import HeroSection from "/components/HomePage/Hero/HeroSection.jsx";
import ServicesSection from "/components/HomePage/Services/ServicesSection.jsx";
import HowItWorksSection from "/components/HomePage/HowItWorks/HowItWorksSection.jsx";
import ContactSection from "/components/HomePage/Contact/ContactSection.jsx";
import Footer from "/components/HomePage/Footer.jsx";
import SustainabilitySection from "/components/HomePage/Sustainability/SustainabilitySection.jsx";
import Navbar from "/components/Navbar/Navbar.jsx";
import ScrollBar from "/components/ScrollBar.jsx";
import StickyNav from "/components/HomePage/StickyNav.jsx";

const Home = () => {
  return (
    <SmoothScroll>
      {/* <ScrollBar /> */}
      {/* <StickyNav /> */}
      <div className="z-50 relative bg-accent">
        <Navbar />
        <HeroSection />
        <ServicesSection />
        <HowItWorksSection />
        <SustainabilitySection />
      </div>
      <ContactSection />
      <Footer />
    </SmoothScroll>
  );
};

export default Home;

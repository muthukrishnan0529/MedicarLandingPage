import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Companies from "../components/Companies";
import Doctors from "../components/Doctor";
import MedicalFeatures from "../components/MedicalFeatures";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

function Home({ darkMode, setDarkMode }) {
  return (
    <>
      {/* <Navbar /> */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Hero />
      <Features />
      <Companies />
      <Doctors />
      <MedicalFeatures />
      <CTA />
      <Footer />
    </>
  );
}

export default Home;

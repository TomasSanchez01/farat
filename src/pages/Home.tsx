import ArchitectureSection from "../components/ArchitectureSection";
import FeatureSection from "../components/FeatureSection";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import ProductionSection from "../components/ProductionSection";
import ProductShowcase from "../components/ProductShowcase";
import ValuesSection from "../components/ValuesSection";

const Home = () => {
  return (
    <div>
      <Navbar></Navbar>
      <Hero />
      <ValuesSection></ValuesSection>
      <ProductShowcase></ProductShowcase>
      <FeatureSection></FeatureSection>
      <ProductionSection></ProductionSection>
      <ArchitectureSection />
      <Footer></Footer>
    </div>
  );
};

export default Home;

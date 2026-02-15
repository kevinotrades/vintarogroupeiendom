import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import CityDevSection from "@/components/CityDevSection";
import NewsSection from "@/components/NewsSection";
import BottomSection from "@/components/BottomSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="bg-background">
      <Header />
      <HeroSection />
      <AboutSection />
      <CityDevSection />
      <NewsSection />
      <BottomSection />
      <Footer />
    </main>
  );
};

export default Index;

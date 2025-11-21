import MainLayout from "@/components/MainLayout";
import Hero from "@/components/Hero";
import CategoryGrid from "@/components/CategoryGrid";
import FeaturedServices from "@/components/FeaturedServices";
import PopularServices from "@/components/PopularServices";
import ServicesCarousel from "@/components/ServicesCarousel";
import TrustSection from "@/components/TrustSection";
import HowItWorks from "@/components/HowItWorks";
import AreaPromotions from "@/components/AreaPromotions";
import AppCTA from "@/components/AppCTA";
import CorporatePartners from "@/components/CorporatePartners";

const Index = () => {
  return (
    <MainLayout layoutType="public">
      <div className="font-inter">
        <Hero />
        <CategoryGrid />
        <FeaturedServices />
        <PopularServices />
        <ServicesCarousel />
        <TrustSection />
        <HowItWorks />
        <AreaPromotions />
        <AppCTA />
        <CorporatePartners />
      </div>
    </MainLayout>
  );
};

export default Index;

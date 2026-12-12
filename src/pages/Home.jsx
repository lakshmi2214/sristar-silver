import HeroSection from '../sections/HeroSection';
import TrustSection from '../sections/TrustSection';
import AboutSection from '../sections/AboutSection';
import ProductsSection from '../sections/ProductsSection';
import RateBannerSection from '../sections/RateBannerSection';
import BranchesSection from '../sections/BranchesSection';
import OnLoadPopup from '../components/OnLoadPopup';
import './Home.css';

export default function Home() {
  return (
    <div className="home-page reference-home">
      <HeroSection />
      <TrustSection />
      <AboutSection />
      <ProductsSection />
      <RateBannerSection />
      <BranchesSection />
      <OnLoadPopup />
    </div>
  );
}

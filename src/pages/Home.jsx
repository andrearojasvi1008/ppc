import HeroSection from '../components/landing/HeroSection';
import IntroSection from '../components/landing/IntroSection';
import Footer from '../components/landing/Footer';

export default function Home() {
  return (
    <div className="bg-white text-foreground antialiased">
      <HeroSection />
      <IntroSection />
      <Footer />
    </div>
  );
}
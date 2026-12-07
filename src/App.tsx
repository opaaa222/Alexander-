import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BiographySection } from './components/BiographySection';
import { CampaignsSection } from './components/CampaignsSection';
import { InteractiveMapSection } from './components/InteractiveMapSection';
import { CaucasusSection } from './components/CaucasusSection';
import { LegacySection } from './components/LegacySection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#1C1917] flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <BiographySection />
        <CampaignsSection />
        <InteractiveMapSection />
        <CaucasusSection />
        <LegacySection />
      </main>
      <Footer />
    </div>
  );
}

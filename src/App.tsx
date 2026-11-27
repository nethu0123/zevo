import React from 'react';
import { Navigation } from './components/Navigation';
import { HeroGatewaySection } from './sections/HeroGatewaySection';
import { WorldOfSolutionsSection } from './sections/WorldOfSolutionsSection';
import { TurningIdeasSection } from './sections/TurningIdeasSection';
import { WhyZevoSection } from './sections/WhyZevoSection';
import { CuriousBeginningSection } from './sections/CuriousBeginningSection';
import { ContactSection } from './sections/ContactSection';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-[#171717] selection:bg-[#E02020] selection:text-white font-['Poppins',sans-serif]">
      {/* Sticky Navigation with Active Indicator */}
      <Navigation />

      <main>
        {/* Section 1: Home (Hero) */}
        <HeroGatewaySection />

        {/* Section 2: Services (4 Solution Hubs) */}
        <WorldOfSolutionsSection />

        {/* Section 3: Process (6 Stages) */}
        <TurningIdeasSection />

        {/* Section 4: Why Zevo */}
        <WhyZevoSection />

        {/* Section 5: My Story (Positioned directly before Contact as requested) */}
        <CuriousBeginningSection />

        {/* Section 6: Let's Connect */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;

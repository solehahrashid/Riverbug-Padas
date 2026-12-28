import { useState } from 'react';
import { BookingEnquirySection } from './components/BookingEnquirySection';
import { CampsSection } from './components/CampsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FaqChecklistSection } from './components/FaqChecklistSection';
import { Footer } from './components/Footer';
import { GalleryReviewsSection } from './components/GalleryReviewsSection';
import { HeroSection } from './components/HeroSection';
import { JourneySection } from './components/JourneySection';
import { LocationsSection } from './components/LocationsSection';
import { MultiDaySection } from './components/MultiDaySection';
import { Navbar } from './components/Navbar';
import { PackagesSection } from './components/PackagesSection';
import { SafetySection } from './components/SafetySection';
import type { EnquiryPackageId } from './data/padasData';

export default function App() {
  const [selectedPackage, setSelectedPackage] = useState<EnquiryPackageId | null>(null);
  const [selectionTimestamp, setSelectionTimestamp] = useState(0);

  const handleSelectPackage = (pkgId: EnquiryPackageId) => {
    setSelectedPackage(pkgId);
    setSelectionTimestamp(Date.now());
    const bookEl = document.getElementById('book');
    if (bookEl) {
      bookEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F1E8] text-[#202824]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-[#183B32] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <ExperienceSection />
        <JourneySection />
        <PackagesSection onSelectPackage={handleSelectPackage} />
        <MultiDaySection onSelectPackage={handleSelectPackage} />
        <CampsSection />
        <SafetySection />
        <LocationsSection />
        <GalleryReviewsSection />
        <FaqChecklistSection />
        <BookingEnquirySection
          selectedPackageFromPage={selectedPackage}
          selectionTimestamp={selectionTimestamp}
        />
      </main>

      <Footer />
    </div>
  );
}

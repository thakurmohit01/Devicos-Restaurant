import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OurStory from './components/OurStory';
import DiningAndBar from './components/DiningAndBar';
import MenuSection from './components/MenuSection';
import EventsSection from './components/EventsSection';
import BookingForm from './components/BookingForm';
import ReviewsSection from './components/ReviewsSection';
import ContactFooter from './components/ContactFooter';

export default function App() {
  const [selectedOccasion, setSelectedOccasion] = useState(null);

  const handleSelectOccasion = (occasionValue) => {
    setSelectedOccasion({ value: occasionValue, ts: Date.now() });
  };

  return (
    <div className="min-h-screen bg-[#0F0D0C] text-[#F5EFE6] flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <OurStory />
        <DiningAndBar />
        <MenuSection />
        <EventsSection onSelectOccasion={handleSelectOccasion} />
        <BookingForm selectedOccasion={selectedOccasion} />
        <ReviewsSection />
      </main>
      <ContactFooter />
    </div>
  );
}

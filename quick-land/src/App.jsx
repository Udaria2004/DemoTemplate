import React, { useState } from 'react';
import TopHeader from './components/TopHeader';
import MainNavbar from './components/MainNavbar';
import HeroCarousel from './components/HeroCarousel';
import AuctionSection from './components/AuctionSection';
import NewsSection from './components/NewsSection';
import InstagramSection from './components/InstagramSection';
import Footer from './components/Footer';
import MobileSearchSection from './components/MobileSearchSection';

function App() {
  // 1. Create the 'brain' state to track if the mobile menu is open
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    /* STRICT FIX: 'overflow-x-hidden' and 'max-w-[100vw]' are maintained here 
       to prevent the horizontal over-extension on iPhone 14 Pro Max (430px).
    */
    <div className="min-h-screen bg-white overflow-x-hidden max-w-[100vw] relative">
      
      {/* 2. Pass the open function to TopHeader */}
      <TopHeader onOpenMenu={() => setIsMenuOpen(true)} />
      
      {/* 3. Pass the state and close function to MainNavbar */}
      <MainNavbar isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <MobileSearchSection />
      
      <HeroCarousel />
      <AuctionSection />
      <NewsSection />
      <InstagramSection />
      <Footer />
    </div>
  );
}

export default App; 0
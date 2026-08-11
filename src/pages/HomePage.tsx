import React from 'react';
import HeroSection from './HomePage/sections/Hero';
import FaqSection from './HomePage/sections/Faq';
import ContactSection from './HomePage/sections/Contact';

export default function HomePage(): React.JSX.Element {
  return (
    <>
      <HeroSection />

      <FaqSection />

      <ContactSection />
    </>
  );
}
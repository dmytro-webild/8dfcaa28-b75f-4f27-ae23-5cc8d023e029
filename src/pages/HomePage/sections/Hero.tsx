import React from 'react';
import Button from '@/components/ui/Button';
import TextAnimation from '@/components/ui/TextAnimation';
import ImageOrVideo from '@/components/ui/ImageOrVideo';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function HeroSection(): React.JSX.Element {
  return (
    <div data-webild-section="Hero" id="hero">
      <section aria-label="Hero section" className="relative w-full min-h-[70vh] md:min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <ImageOrVideo
            imageSrc="https://storage.googleapis.com/webild/users/user_3HVH8DuWjLbu1ZBz99dN3DDNiEp/uploaded-1786013190911-bahc27jf.jpg"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <ScrollReveal variant="fade-blur" className="relative z-10 flex flex-col items-center text-center gap-6 w-content-width mx-auto px-4">
          <TextAnimation
            text="Welcome to The Red Lion"
            variant="slide-up"
            gradientText={false}
            tag="h1"
            className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight text-white text-balance"
          />

          <TextAnimation
            text="A classic coastal pub in the heart of Newquay, Cornwall. Serving fresh local seafood, hearty pub classics, and fine Cornish ale with unforgettable sea views."
            variant="fade-blur"
            gradientText={false}
            tag="p"
            className="text-lg md:text-xl text-white/90 max-w-content-width text-balance"
          />

          <div className="flex flex-wrap justify-center gap-4 mt-2">
            <Button text="Book Now" href="#contact" variant="primary" />
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
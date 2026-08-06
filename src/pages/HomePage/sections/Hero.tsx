import React from 'react';
import Button from '@/components/ui/Button';
import TextAnimation from '@/components/ui/TextAnimation';
import ImageOrVideo from '@/components/ui/ImageOrVideo';
import ScrollReveal from '@/components/ui/ScrollReveal';
import Tag from '@/components/ui/Tag';
import { Utensils, Waves, Wine } from 'lucide-react';

export default function HeroSection(): React.JSX.Element {
  return (
    <div data-webild-section="Hero" id="hero">
      <section aria-label="Hero section" className="relative overflow-hidden">
        <div className="flex flex-col w-content-width mx-auto">
          <div className="flex flex-col items-center text-center gap-6 max-w-content-width mx-auto">
            <div className="flex flex-wrap justify-center gap-2">
              <Tag text="Traditional Cornish Pub" icon={Utensils} />
              <Tag text="Overlooking Towan Beach" icon={Waves} />
              <Tag text="Local Ales & Fine Wine" icon={Wine} />
            </div>

            <TextAnimation
              text="Welcome to The Red Lion"
              variant="slide-up"
              gradientText={true}
              tag="h1"
              className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight text-balance"
            />

            <TextAnimation
              text="A classic coastal pub in the heart of Newquay, Cornwall. Serving fresh local seafood, hearty pub classics, and fine Cornish ale with unforgettable sea views."
              variant="fade-blur"
              gradientText={false}
              tag="p"
              className="text-lg md:text-xl text-accent max-w-content-width text-balance"
            />

            <div className="flex flex-wrap justify-center gap-4 mt-2">
              <Button text="View Our Menu" href="#menu" variant="primary" />
              <Button text="Book a Table" href="#contact" variant="secondary" />
            </div>
          </div>

          <ScrollReveal variant="slide-up" className="w-full">
            <div className="relative w-full h-[400px] md:h-[520px] rounded-theme overflow-hidden card">
              <ImageOrVideo
                imageSrc="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1600&q=80"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent pointer-events-none" />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
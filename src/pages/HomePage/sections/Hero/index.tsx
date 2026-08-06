import React from 'react';
import Button from '@/components/ui/Button';
import TextAnimation from '@/components/ui/TextAnimation';
import ImageOrVideo from '@/components/ui/ImageOrVideo';

export default function HeroSection(): React.JSX.Element {
  return (
    <section id="hero" className="relative w-full min-h-[85vh] md:min-h-[90vh] flex items-center justify-center overflow-hidden bg-background">
      {/* Full-width hero image background */}
      <div className="absolute inset-0 w-full h-full z-0">
        <ImageOrVideo
          imageSrc=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
      </div>

      {/* Hero content */}
      <div className="relative z-10 w-content-width mx-auto flex flex-col items-center text-center gap-6">
        <div className="px-4 py-1.5 text-sm card rounded-full backdrop-blur-md bg-card/80 border border-foreground/10 w-fit">
          <p className="font-medium text-foreground">Welcome to The Red Lion</p>
        </div>

        <TextAnimation
          text="The Perfect Pub Experience"
          variant="slide-up"
          gradientText={false}
          tag="h1"
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground max-w-content-width leading-[1.1]"
        />

        <TextAnimation
          text="Experience authentic Cornish hospitality, local craft ales, and fresh coastal cuisine with breathtaking ocean views in the heart of Newquay."
          variant="slide-up"
          gradientText={false}
          tag="p"
          className="text-lg md:text-2xl text-foreground/80 max-w-content-width leading-relaxed"
        />

        <div className="flex flex-wrap justify-center gap-4 mt-4">
          <Button text="Book a Table" href="#contact" variant="primary" />
          <Button text="Explore Menu" href="#contact" variant="secondary" />
        </div>
      </div>
    </section>
  );
}
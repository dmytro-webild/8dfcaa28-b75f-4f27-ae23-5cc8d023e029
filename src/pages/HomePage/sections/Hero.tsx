import Button from "@/components/ui/Button";
import TextAnimation from "@/components/ui/TextAnimation";
import ImageOrVideo from "@/components/ui/ImageOrVideo";

export default function HeroSection() {
  return (
    <section
      id="hero"
      data-webild-section="HeroSection"
      className="relative w-full flex flex-col items-center justify-center overflow-hidden bg-background"
    >
      <div className="w-content-width mx-auto flex flex-col items-center text-center gap-6 relative z-10">
        <div className="px-4 py-1.5 text-sm card rounded-full backdrop-blur-md border border-foreground/10">
          <p className="font-medium tracking-wide">Welcome to The Red Lion</p>
        </div>

        <TextAnimation
          text="The Perfect Pub Experience"
          variant="slide-up"
          gradientText={false}
          tag="h1"
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground text-balance max-w-content-width"
        />

        <TextAnimation
          text="Experience authentic Cornish hospitality, traditional pub classics, and fine local ales in a historic coastal setting."
          variant="fade-blur"
          gradientText={false}
          tag="p"
          className="max-w-content-width text-lg md:text-xl text-foreground/90 leading-relaxed text-balance"
        />

        <div className="flex flex-wrap justify-center items-center gap-4 mt-2">
          <Button text="Book a Table" href="#contact" variant="primary" />
          <Button text="Explore Menu" href="#menu" variant="secondary" />
        </div>

        <div className="w-full max-w-content-width h-72 md:h-96 lg:h-[28rem] card rounded-theme overflow-hidden mt-6 relative shadow-lg">
          <ImageOrVideo
            imageSrc=""
            className="absolute inset-0 size-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
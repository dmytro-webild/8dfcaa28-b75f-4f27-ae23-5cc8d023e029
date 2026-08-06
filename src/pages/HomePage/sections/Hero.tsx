import Button from "@/components/ui/Button";
import TextAnimation from "@/components/ui/TextAnimation";
import ImageOrVideo from "@/components/ui/ImageOrVideo";

export default function HeroSection() {
  return (
    <section
      id="hero"
      data-webild-section="HeroSection"
      className="relative w-full min-h-[85vh] md:min-h-svh flex items-center justify-center overflow-hidden"
    >
      {/* Full-width hero image spanning the entire area */}
      <div className="absolute inset-0 w-full h-full -z-10 overflow-hidden">
        <ImageOrVideo
          imageSrc=""
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="w-content-width mx-auto flex flex-col items-center text-center gap-6 relative z-10">
        <div className="px-4 py-1.5 text-sm card rounded-full backdrop-blur-md bg-background/80 border border-foreground/10">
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

        <div className="flex flex-wrap justify-center items-center gap-4 mt-4">
          <Button text="Book a Table" href="#contact" variant="primary" />
          <Button text="Explore Menu" href="#menu" variant="secondary" />
        </div>
      </div>
    </section>
  );
}
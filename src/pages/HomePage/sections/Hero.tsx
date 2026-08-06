import Button from "@/components/ui/Button";
import TextAnimation from "@/components/ui/TextAnimation";
import ImageOrVideo from "@/components/ui/ImageOrVideo";

export default function HeroSection() {
  return (
    <section
      id="hero"
      data-webild-section="hero"
      className="relative w-full min-h-[80vh] flex items-center justify-center overflow-hidden bg-background py-6"
    >
      <div className="w-content-width mx-auto relative rounded-3xl overflow-hidden min-h-[70vh] flex flex-col items-center justify-center p-8 md:p-16 shadow-2xl">
        <ImageOrVideo
          imageSrc="https://storage.googleapis.com/webild/users/user_3HVH8DuWjLbu1ZBz99dN3DDNiEp/uploaded-1786014791792-gy345904.jpg"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 flex flex-col items-center text-center gap-6 max-w-3xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white drop-shadow">
            Welcome to The Red Lion
          </h1>

          <p className="text-lg md:text-xl text-white/90 leading-relaxed text-balance drop-shadow">
            Experience authentic Cornish hospitality and traditional pub classics in a historic coastal setting.
          </p>

          <div className="flex justify-center items-center gap-4 mt-2">
            <Button text="Book a Table" href="#contact" variant="primary" />
          </div>
        </div>
      </div>
    </section>
  );
}

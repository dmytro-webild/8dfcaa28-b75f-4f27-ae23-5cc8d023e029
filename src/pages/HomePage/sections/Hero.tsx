import Button from "@/components/ui/Button";
import ImageOrVideo from "@/components/ui/ImageOrVideo";

export default function HeroSection() {
  return (
    <section
      id="hero"
      data-webild-section="hero"
      className="relative w-full min-h-svh flex items-center justify-center overflow-hidden bg-background"
    >
      <ImageOrVideo
        imageSrc="https://storage.googleapis.com/webild/users/user_3HVH8DuWjLbu1ZBz99dN3DDNiEp/uploaded-1786014791792-gy345904.jpg"
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 w-content-width mx-auto px-6 flex flex-col items-center text-center gap-6 max-w-content-width">
        <div className="flex flex-col items-center justify-center gap-4">
          <img
            src="https://storage.googleapis.com/webild/users/user_3HVH8DuWjLbu1ZBz99dN3DDNiEp/uploaded-1786018173880-kjy3wq7l.png"
            alt="The Red Lion Emblem"
            className="h-28 md:h-36 w-auto object-contain drop-shadow-md"
          />
          <img
            src="https://storage.googleapis.com/webild/users/user_3HVH8DuWjLbu1ZBz99dN3DDNiEp/uploaded-1786018173878-faq83p20.png"
            alt="The Red Lion"
            className="h-12 md:h-16 w-auto object-contain drop-shadow-md"
          />
        </div>

        <p className="text-lg md:text-xl text-white/90 leading-relaxed text-balance drop-shadow">
          Experience authentic Cornish hospitality and traditional pub classics in a historic coastal setting.
        </p>

        <div className="flex justify-center items-center gap-4 mt-2">
          <Button text="Book a Table" href="#contact" variant="primary" />
        </div>
      </div>
    </section>
  );
}
import AboutText from '@/components/sections/about/AboutText';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqSimple from '@/components/sections/faq/FaqSimple';
import FeaturesBentoGrid from '@/components/sections/features/FeaturesBentoGrid';
import FeaturesRevealCardsBento from '@/components/sections/features/FeaturesRevealCardsBento';
import HeroOverlayMarquee from '@/components/sections/hero/HeroOverlayMarquee';
import TestimonialRatingCards from '@/components/sections/testimonial/TestimonialRatingCards';
import { Utensils, Waves, Wine } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroOverlayMarquee
      tag="Welcome to Newquay"
      title="The Red Lion"
      description="Your local home by the coast, serving fine ales and classic comfort food in a warm, historic setting."
      primaryButton={{
        text: "Book a Table",
        href: "#contact",
      }}
      secondaryButton={{
        text: "View Menu",
        href: "#menu",
      }}
      items={[
        {
          text: "Real Ales",
          icon: Wine,
        },
        {
          text: "Local Food",
          icon: Utensils,
        },
        {
          text: "Coastal Vibes",
          icon: Waves,
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/row-decorative-light-bulbs-hanging-cafe_181624-58119.jpg"
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutText
      title="A Historic Coastal Gem"
      primaryButton={{
        text: "Learn More",
        href: "#menu",
      }}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="features" data-section="features">
    <SectionErrorBoundary name="features">
          <FeaturesBentoGrid
      tag="Why Visit Us"
      title="The Perfect Pub Experience"
      description="Discover why locals and visitors choose The Red Lion for their coastal getaway."
      features={[
        {
          title: "Fresh Local Produce",
          description: "Sourced daily from Cornwall’s finest farmers and fishermen.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-food-banquet_23-2149893461.jpg",
        },
        {
          title: "Craft & Real Ales",
          description: "An extensive range of local ales and premium craft beers on tap.",
          imageSrc: "http://img.b2bpic.net/free-photo/filling-beer-glass_23-2148111066.jpg",
        },
        {
          title: "Cosy Atmosphere",
          description: "Warm fireplaces, authentic character, and a welcoming team.",
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-image-luxurious-dining-room-with-ornate-chairs-as-seen-through-open-door_181624-24717.jpg",
        },
        {
          title: "Live Community Hub",
          description: "Regular live music events and local community celebrations.",
          imageSrc: "http://img.b2bpic.net/free-photo/acoustic-guitar-black-background-with-candles_169016-62302.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="menu" data-section="menu">
    <SectionErrorBoundary name="menu">
          <FeaturesRevealCardsBento
      tag="Our Menu"
      title="Taste of Cornwall"
      description="From classic pub favorites to seasonal specialties."
      items={[
        {
          title: "Classic Burger",
          description: "Our signature beef patty, served with hand-cut chips.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-green-burgers-with-green-salad-inside-round-plate-green-desk_140725-11624.jpg",
        },
        {
          title: "Steak & Ale Pie",
          description: "Slow-cooked beef in local ale, encased in flaky pastry.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-homemade-cottage-cheese-pie-tart-with-fresh-cottage-cheese-honey-top-view_114579-9466.jpg",
        },
        {
          title: "Cornish Real Ale",
          description: "Freshly poured pints from our local brewery partners.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/person-pouring-guarana-drink-glass-from-bottle_23-2150765618.jpg",
        },
        {
          title: "Catch of the Day",
          description: "Fresh fish sourced straight from Newquay harbor.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/platter-fried-prawn-served-with-beer-mugs_140725-6969.jpg",
        },
        {
          title: "Toffee Pudding",
          description: "Classic sweet treat to finish your meal.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/indulgent-dessert-plate-with-chocolate-caramel-cream-generative-ai_188544-40739.jpg",
        },
        {
          title: "Sunday Roast",
          description: "Seasonal roast with all the trimmings.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/chicken-levengi-table_140725-8211.jpg",
        },
        {
          title: "Wine List",
          description: "Fine selection of hand-picked wines.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/table-setting-dinner_74190-4483.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialRatingCards
      tag="Happy Guests"
      title="Loved by Our Locals"
      description="See what our visitors have to say about their experience."
      testimonials={[
        {
          name: "Sarah P.",
          role: "Visitor",
          quote: "The best burger I've had in Newquay! So cozy.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-sitting-indoor-urban-cafe_158595-666.jpg",
        },
        {
          name: "James L.",
          role: "Local",
          quote: "Proper pub vibes. Great local ales.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-woman-opening-her-hands-white-background_176474-114630.jpg",
        },
        {
          name: "Emma W.",
          role: "Visitor",
          quote: "Lovely staff, beautiful atmosphere, and great food.",
          rating: 4,
          imageSrc: "http://img.b2bpic.net/free-photo/samesex-homosexual-female-partners-drinking-coffee-eating-cakes-restaurant_273609-9461.jpg",
        },
        {
          name: "Mark D.",
          role: "Local",
          quote: "Always a warm welcome at The Red Lion.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/man-smiling-with-arms-crossed_1187-3243.jpg",
        },
        {
          name: "Clare M.",
          role: "Visitor",
          quote: "Fabulous Sunday roast, will be back!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/two-men-spending-time-together-pub_329181-18348.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqSimple
      tag="FAQs"
      title="Common Questions"
      description="Answers to your queries about visiting The Red Lion."
      items={[
        {
          question: "Do you take table bookings?",
          answer: "Yes, we highly recommend booking in advance for dinner and weekends.",
        },
        {
          question: "Are you dog friendly?",
          answer: "Absolutely! We love welcoming furry friends in the pub.",
        },
        {
          question: "Do you have vegetarian options?",
          answer: "Yes, our menu includes a variety of vegetarian and vegan choices.",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Get in touch"
      text="Ready for a pint? Book your table today."
      primaryButton={{
        text: "Book Now",
        href: "mailto:hello@theredlionnewquay.com",
      }}
      secondaryButton={{
        text: "Call Us",
        href: "tel:+441637000000",
      }}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}

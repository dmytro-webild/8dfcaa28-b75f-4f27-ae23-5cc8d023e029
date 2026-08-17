import React, { useEffect, useRef } from 'react';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function ContactSection(): React.JSX.Element {
  const widgetContainerRef = useRef<HTMLDivElement>(null);
  const directBookingUrl = "https://booking.designmynight.com/booking?venue=6a21a5b197dc93949143eb12";

  useEffect(() => {
    const container = widgetContainerRef.current;
    if (!container) return;

    // Clear previous contents
    container.innerHTML = '';

    // Add stylesheet
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.type = 'text/css';
    link.href = 'https://onsass.designmynight.com/?background-color=%23FFFFFF&primary-color=%232b180a&body-text-color=%23000000&outer-border-color=gray';
    container.appendChild(link);

    // Add script tag with required dmn attributes
    const script = document.createElement('script');
    script.src = 'https://widgets.designmynight.com/bookings-partner.min.js';
    script.setAttribute('dmn-booking-form', 'true');
    script.setAttribute('venue', '6a21a5b197dc93949143eb12');
    script.setAttribute('hide-offers', 'true');
    script.setAttribute('hide-powered-by', 'false');
    script.setAttribute('search-venues', 'false');
    script.setAttribute('monday-first', 'true');
    script.async = true;

    container.appendChild(script);
  }, []);

  return (
    <div id="contact" data-section="contact" data-webild-section="contact" className="bg-background py-12 md:py-16">
      <SectionErrorBoundary name="contact">
        <div className="w-content-width mx-auto px-4 sm:px-6 flex flex-col items-center">
          <div className="text-center max-w-2xl mb-8">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
              Book a Table
            </h2>
            <p className="mt-4 text-base md:text-lg text-accent">
              Reserve your spot at The Red Lion and enjoy authentic pub classics & historic coastal hospitality.
            </p>
          </div>

          <div className="w-full max-w-4xl min-h-[550px] rounded-2xl bg-card p-4 sm:p-6 shadow-md border border-foreground/10 flex flex-col items-center justify-center">
            <div 
              ref={widgetContainerRef} 
              id="dmn-booking-container" 
              className="w-full min-h-[500px] bg-white rounded-xl overflow-hidden p-2 text-foreground"
            />
          </div>

          <div className="mt-6 text-center">
            <a
              href={directBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold bg-primary-cta text-primary-cta-text hover:opacity-90 transition-opacity shadow-sm"
            >
              <span>Book Table on DesignMyNight</span>
              <span className="text-xs">↗</span>
            </a>
          </div>
        </div>
      </SectionErrorBoundary>
    </div>
  );
}

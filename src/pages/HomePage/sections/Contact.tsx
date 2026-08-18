import React, { useEffect, useRef } from 'react';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function ContactSection(): React.JSX.Element {
  const widgetContainerRef = useRef<HTMLDivElement>(null);
  const directBookingUrl = "https://booking.designmynight.com/booking?venue=6a21a5b197dc93949143eb12";

  useEffect(() => {
    const container = widgetContainerRef.current;
    if (!container) return;

    container.innerHTML = '';

    // Add stylesheet
    const stylesheetId = 'dmn-widget-style';
    if (!document.getElementById(stylesheetId)) {
      const link = document.createElement('link');
      link.id = stylesheetId;
      link.rel = 'stylesheet';
      link.type = 'text/css';
      link.href = 'https://onsass.designmynight.com/?background-color=%23FFFFFF&primary-color=%232b180a&body-text-color=%23000000&outer-border-color=gray';
      document.head.appendChild(link);
    }

    // Create fieldset element with required dmn attributes
    const fieldset = document.createElement('fieldset');
    fieldset.setAttribute('dmn-booking-form', 'true');
    fieldset.setAttribute('venue', '6a21a5b197dc93949143eb12');
    fieldset.setAttribute('hide-offers', 'true');
    fieldset.setAttribute('hide-powered-by', 'false');
    fieldset.setAttribute('search-venues', 'false');
    fieldset.setAttribute('monday-first', 'true');
    fieldset.style.border = 'none';
    fieldset.style.padding = '0';
    fieldset.style.margin = '0';
    fieldset.style.width = '100%';
    fieldset.style.minHeight = '500px';

    container.appendChild(fieldset);

    // Add script tag to trigger widget initialization
    const scriptId = 'dmn-booking-script';
    const oldScript = document.getElementById(scriptId);
    if (oldScript) {
      oldScript.remove();
    }

    const script = document.createElement('script');
    script.id = scriptId;
    script.src = 'https://widgets.designmynight.com/bookings-partner.min.js';
    script.async = true;
    container.appendChild(script);

    // Fallback: If the script fails to initialize an iframe within 2 seconds, embed direct iframe
    const fallbackTimer = setTimeout(() => {
      if (container && fieldset && fieldset.children.length === 0) {
        const iframe = document.createElement('iframe');
        iframe.src = 'https://booking.designmynight.com/booking?venue=6a21a5b197dc93949143eb12';
        iframe.style.width = '100%';
        iframe.style.height = '550px';
        iframe.style.border = 'none';
        iframe.style.borderRadius = '12px';
        iframe.title = 'DesignMyNight Booking';
        fieldset.appendChild(iframe);
      }
    }, 2000);

    return () => {
      clearTimeout(fallbackTimer);
    };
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

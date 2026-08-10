import React from 'react';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function ContactSection(): React.JSX.Element {
  const bookingUrl = "https://booking.designmynight.com/booking?venue=6a21a5b197dc93949143eb12&hide_offers=true&hide_powered_by=false&search_venues=false&monday_first=true&show_type_first=true";

  return (
    <div id="contact" data-section="contact" data-webild-section="contact" className="bg-background py-16">
      <SectionErrorBoundary name="contact">
        <div className="w-content-width mx-auto px-6 flex flex-col items-center">
          <div className="text-center max-w-content-width mb-8">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
              Book a Table
            </h2>
            <p className="mt-4 text-base md:text-lg text-accent">
              Reserve your spot at The Red Lion and enjoy authentic pub classics & historic coastal hospitality.
            </p>
          </div>

          <div 
            id="dmn-booking-container"
            className="w-full max-w-content-width min-h-[550px] flex justify-center items-center rounded-xl bg-card p-2 sm:p-4 shadow-sm border border-foreground/10 overflow-hidden"
          >
            <iframe
              src={bookingUrl}
              title="DesignMyNight Table Booking"
              className="w-full h-[550px] border-0 rounded-lg"
              style={{ width: '100%', minHeight: '520px', border: 'none' }}
            />
          </div>
        </div>
      </SectionErrorBoundary>
    </div>
  );
}

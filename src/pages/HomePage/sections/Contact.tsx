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

      <div className="w-full max-w-content-width min-h-[580px] rounded-xl bg-card p-2 sm:p-4 shadow-sm border border-foreground/10 overflow-hidden flex flex-col items-center justify-center">
        <iframe
          title="DesignMyNight Booking Widget"
          srcDoc={`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <base href="https://widgets.designmynight.com/">
  <link rel="stylesheet" type="text/css" href="https://onsass.designmynight.com/?background-color=%23FFFFFF&primary-color=%236DA8A6&body-text-color=%23000000&outer-border-color=gray">
  <style>
    html, body { margin: 0; padding: 0; background-color: #ffffff; min-height: 520px; font-family: system-ui, -apple-system, sans-serif; }
  </style>
</head>
<body>
  <script src="https://widgets.designmynight.com/bookings-partner.min.js" dmn-booking-form="true" venue="6a21a5b197dc93949143eb12" hide-offers="true" hide-powered-by="false" search-venues="false" monday-first="true" locale="undefined"></script>
</body>
</html>`}
          className="w-full h-[580px] border-0 rounded-lg bg-white"
          allow="payment; geolocation"
        />
      </div>

      <div className="mt-6 text-center">
        <a
          href="https://booking.designmynight.com/booking?venue=6a21a5b197dc93949143eb12&hide_offers=true&hide_powered_by=false&search_venues=false&monday_first=true&show_type_first=true"
          target="_blank"
          rel="noopener noreferrer"
          className="primary-button inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium"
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
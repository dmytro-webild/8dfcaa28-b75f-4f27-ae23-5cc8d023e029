import FooterSimpleCard from '@/components/sections/footer/FooterSimpleCard';
import NavbarDropdown from '@/components/ui/NavbarDropdown';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

export default function Layout() {
  const navItems = [
  {
    "name": "Home",
    "href": "#hero"
  },
  {
    "name": "About",
    "href": "#about"
  },
  {
    "name": "Contact",
    "href": "#contact"
  },
  {
    "name": "Features",
    "href": "#features"
  },
  {
    "name": "Testimonials",
    "href": "#testimonials"
  },
  {
    "name": "Faq",
    "href": "#faq"
  }
];

  return (
    <StyleProvider buttonVariant="bubble" siteBackground="noise" heroBackground="cornerGlow">
      <SiteBackgroundSlot />
      <SectionErrorBoundary name="navbar">
        <NavbarDropdown
      logo="The Red Lion"
      ctaButton={{
        text: "Book Now",
        href: "#contact",
      }}
     navItems={navItems} />
      </SectionErrorBoundary>
      <main className="flex-grow">
        <Outlet />
      </main>
      <SectionErrorBoundary name="footer">
        <FooterSimpleCard
      brand="The Red Lion"
      columns={[
        {
          title: "Visit Us",
          items: [
            {
              label: "N Quay Hill, Newquay, TR7 1HE",
              href: "https://maps.google.com/?q=N+Quay+Hill+Newquay+TR7+1HE",
            },
            {
              label: "Redlion@trianglebarsgroup.com",
              href: "mailto:Redlion@trianglebarsgroup.com",
            },
          ],
        },
        {
          title: "Opening Hours",
          items: [
            {
              label: "Mon - Thu: 12pm - 12am",
              href: "#",
            },
            {
              label: "Fri - Sat: 10am - 1am",
              href: "#",
            },
            {
              label: "Sun: 10am - 11pm",
              href: "#",
            },
            {
              label: "Kitchen: 12pm - 9pm",
              href: "#",
            },
          ],
        },
      ]}
      copyright="© 2024 The Red Lion. All rights reserved."
      links={[
        {
          label: "Privacy",
          href: "#",
        },
        {
          label: "Cookies",
          href: "#",
        },
      ]}
    />
      </SectionErrorBoundary>
    </StyleProvider>
  );
}

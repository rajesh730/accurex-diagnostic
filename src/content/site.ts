/**
 * Every fact about the business lives here. Pages never hard-code them.
 * Only add what the lab has confirmed. A null value is hidden on the site.
 */
type Site = {
  name: string;
  tagline: string;
  description: string;
  phone: { label: string; href: string };
  email: string;
  address: { line: string; city: string; country: string };
  mapsUrl: string;
  /** Example: "Sunday to Friday, 7 am to 6 pm" */
  hours: string | null;
};

export const site: Site = {
  name: "Accurex Diagnostic",
  tagline: "Accurate Diagnosis... Healthier Tomorrow...",
  description:
    "Diagnostic lab in Sankhamul, Kathmandu. We test samples collected from polyclinics and welcome walk-in patients.",
  phone: { label: "01-5903293", href: "tel:+97715903293" },
  email: "accurexdiagnosticnepal@gmail.com",
  address: { line: "Kathmandu-31, Sankhamul", city: "Kathmandu", country: "Nepal" },
  // Opens the neighbourhood. Replace with the lab's own Google Maps link.
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Sankhamul%2C%20Kathmandu%2C%20Nepal",
  hours: null,
};

/** Who built the site, credited in the footer. */
export const builder = { name: "Infobytes Nepal", url: "https://www.infobytesnepal.com/" };

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/clinics", label: "For clinics" },
  { href: "/patients", label: "For patients" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
] as const;

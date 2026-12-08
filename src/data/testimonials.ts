/**
 * CLIENT TESTIMONIALS — REAL QUOTES ONLY.
 * Add genuine feedback from ClouQ clients, with their permission. Do not
 * add invented or sample quotes: the homepage shows this list as real.
 * While the list is empty, the testimonials section is hidden.
 *
 * Example entry:
 * {
 *   quote: "What the client said, in their words.",
 *   name: "Client name",
 *   role: "Owner",
 *   company: "Business name",
 *   location: "Chennai",          // optional
 *   rating: 5,                    // optional, 1–5
 * },
 */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  location?: string;
  rating?: number;
};

export const testimonials: Testimonial[] = [];

/**
 * Testimonials shown in the marquee on the landing page.
 *
 * No avatar images: these were previously stock photos from Unsplash and
 * pravatar.cc attached to named people, which reads as fabricated. Initials on
 * a tinted circle are honest and render instantly with no network request.
 *
 * Each entry carries its own quote. Every card previously rendered one
 * hardcoded sentence regardless of who was credited with it.
 */
export const testimonials = [
  {
    id: 'rajan-krishnan',
    name: 'Rajan Krishnan',
    handle: '@rakrishnan_dev',
    accent: '#0ea5e9',
    quote:
      "Selva's technical leadership and delivery quality set a new benchmark for our team.",
  },
  {
    id: 'priya-nair',
    name: 'Priya Nair',
    handle: '@priyanair_tech',
    accent: '#10b981',
    quote:
      'He shipped our authentication rewrite ahead of schedule and documented every decision along the way.',
  },
  {
    id: 'arun-mehta',
    name: 'Arun Mehta',
    handle: '@arunmehta_lead',
    accent: '#f4c400',
    quote:
      'Rare combination: deep backend instincts paired with genuine care for how the product feels to use.',
  },
  {
    id: 'deepa-suresh',
    name: 'Deepa Suresh',
    handle: '@deepa_itoi',
    accent: '#f97316',
    quote:
      'Code reviews with Selva made the whole team better. Our defect rate dropped noticeably within a quarter.',
  },
];

/** "Rajan Krishnan" -> "RK" */
export function initialsOf(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export default testimonials;

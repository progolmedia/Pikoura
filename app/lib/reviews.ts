export type Crumb = { label: string; href: string };

export type ReviewSection = {
  id: string;
  label: string;
};

export type ReviewFaq = { q: string; a: string };

export type ReviewPageData = {
  crumbs: Crumb[];
  updated: string;
  title: string;
  titleItalic: string;
  dek: string;
  score: string;
  author: { initials: string; name: string; role: string };
  reviewer: { initials: string; label: string; team: string };
  verdictTitle: string;
  verdict: string;
  verdictPoints: string[];
  price: string;
  priceNote: string;
  visitHref: string;
  visitLabel: string;
  disclosure: string;
  quickTake: string[];
  bottomLine: string;
  likes: string[];
  caveats: string[];
  howItWorks: string;
  medicalNote?: string;
  faqs: ReviewFaq[];
  glance: { label: string; value: string }[];
};

export const SECTIONS: ReviewSection[] = [
  { id: "quick-take", label: "The quick take" },
  { id: "pros-cons", label: "Pros & cons" },
  { id: "how-it-works", label: "How it works" },
  { id: "features", label: "Features" },
  { id: "pricing", label: "Pricing" },
  { id: "who", label: "Who it's for" },
  { id: "alternatives", label: "Alternatives" },
  { id: "faq", label: "FAQ" },
  { id: "sources", label: "Sources" },
];

export const MODERN_HEALTH: ReviewPageData = {
  crumbs: [
    { label: "Home", href: "/" },
    { label: "Health", href: "/health" },
    { label: "Weight Loss", href: "/health/weight-loss" },
    { label: "Reviews", href: "/health/modern-health" },
  ],
  updated: "Updated October 18, 2026",
  title: "Modern Health review:",
  titleItalic: "Is it worth it?",
  dek: "A flexible online weight management program with strong clinical access—but a few costs to understand before you commit.",
  score: "4.5",
  author: { initials: "AM", name: "Alex Morgan", role: "Senior Health Editor" },
  reviewer: { initials: "ER", label: "Expert reviewed", team: "Clinical review team" },
  verdictTitle: "A thoughtful, supported option for long-term care.",
  verdict:
    "Modern Health stands out for accessible clinician support, a clear digital experience and plans designed around sustainable progress. It is best for people who value ongoing guidance over the lowest possible monthly price.",
  verdictPoints: ["Strong clinical access", "Clear ongoing support", "Flexible plan options"],
  price: "$99",
  priceNote: "/month",
  visitHref: "https://example.com",
  visitLabel: "Visit Modern Health",
  disclosure:
    "Editorial disclosure: We independently research and evaluate every service. If you purchase through our links, we may earn a commission at no added cost to you.",
  quickTake: [
    "Choosing an online weight management program is a personal decision. The best services combine responsible clinical care, practical support and costs that are clear before you enroll.",
    "Modern Health performs well across those measures. Its onboarding feels considered rather than rushed, and its care model puts ongoing access at the center of the experience.",
  ],
  bottomLine:
    "Our bottom line: Modern Health is a compelling choice for people seeking structure and support, provided its monthly cost fits the budget.",
  likes: [
    "Convenient online clinical consultations",
    "Ongoing messaging and progress support",
    "Straightforward digital experience",
    "Plans tailored to individual needs",
  ],
  caveats: [
    "Medication costs may be separate",
    "Availability varies by location",
    "Not designed for urgent care",
  ],
  howItWorks:
    "The process begins with an online health history and eligibility screening. If appropriate, you meet with a licensed clinician to discuss goals, health context and available paths.",
  medicalNote:
    "Prescription treatments are not suitable for everyone. Eligibility, medication choice and ongoing care should always be determined by a licensed professional.",
  faqs: [
    {
      q: "Is Modern Health legitimate?",
      a: "Modern Health connects eligible members with licensed professionals through its online platform. Service availability and treatment options vary by location.",
    },
    {
      q: "Does the monthly fee include medication?",
      a: "The membership covers the program and clinical access. Medication, when prescribed, is usually billed separately.",
    },
    {
      q: "Can I cancel my plan?",
      a: "Yes. Cancellation terms are in the membership agreement. Check the notice period before you enroll.",
    },
  ],
  glance: [
    { label: "Best for", value: "Ongoing support" },
    { label: "Starting at", value: "$99/month" },
    { label: "Format", value: "100% online" },
    { label: "Rating", value: "4.5 / 5" },
  ],
};
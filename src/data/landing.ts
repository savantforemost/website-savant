export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  svgPath: string;
  bgClass: string;
}

export interface FeatureBenefit {
  id: string;
  title: string;
  description: string;
  iconPath: string;
}

export interface TrustSignal {
  id: string;
  title: string;
  description: string;
  iconPath: string;
}

export interface MoreFeatureItem {
  id: string;
  title: string;
  description: string;
  iconPath: string;
  iconBgClass: string;
}

export interface UseCaseStory {
  id: string;
  audience: string;
  title: string;
  description: string;
  imagePath: string;
  imageAlt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FooterColumn {
  heading: string;
  links: NavLink[];
}

export const DESKTOP_NAV_LINKS: NavLink[] = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Find workers", href: "#find-workers" },
  { label: "For professionals", href: "#for-professionals" },
  { label: "Safety", href: "#safety" },
  { label: "FAQ", href: "#faq" },
];

export const MOBILE_NAV_LINKS: NavLink[] = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Find workers", href: "#find-workers" },
  { label: "Services", href: "#services" },
  { label: "For professionals", href: "#for-professionals" },
  { label: "Safety", href: "#safety" },
  { label: "FAQ", href: "#faq" },
];

export const HOW_IT_WORKS_BENEFITS = [
  {
    id: "service",
    title: "Start with a service",
    description: "Find the right category.",
  },
  {
    id: "time",
    title: "Choose a time",
    description: "Get help on your schedule.",
  },
];

export const TRUST_SIGNALS: TrustSignal[] = [
  {
    id: "identity-checks",
    title: "Identity checks",
    description: "Understand each worker’s verification status.",
    iconPath: "/svg/icons/identity-checks.svg",
  },
  {
    id: "work-history",
    title: "Work history",
    description: "Review experience and completed work.",
    iconPath: "/svg/icons/work-history.svg",
  },
  {
    id: "local-discovery",
    title: "Local discovery",
    description: "Find workers who serve your area.",
    iconPath: "/svg/icons/local-discovery.svg",
  },
];

export const PAYMENT_BENEFITS: FeatureBenefit[] = [
  {
    id: "pay-through-savant",
    title: "Pay through Savant",
    description: "Review the agreed price before you pay.",
    iconPath: "/svg/icons/pay-through-savant.svg",
  },
  {
    id: "review-the-work",
    title: "Review the work",
    description: "Check the result before payment is released.",
    iconPath: "/svg/icons/review-work.svg",
  },
  {
    id: "get-help",
    title: "Get help if something goes wrong",
    description: "Report an issue and follow its progress.",
    iconPath: "/svg/icons/get-help.svg",
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "generator-repair",
    name: "Generator repair",
    svgPath: "/svg/services/generator-repair.svg",
    bgClass: "bg-tint-lavender",
  },
  {
    id: "plumbing",
    name: "Plumbing",
    svgPath: "/svg/services/plumbing.svg",
    bgClass: "bg-tint-blue",
  },
  {
    id: "electrical",
    name: "Electrical",
    svgPath: "/svg/services/electrical.svg",
    bgClass: "bg-tint-amber",
  },
  {
    id: "ac-fridge",
    name: "AC & fridge",
    svgPath: "/svg/services/ac-fridge.svg",
    bgClass: "bg-tint-mint",
  },
  {
    id: "cleaning",
    name: "Cleaning",
    svgPath: "/svg/services/cleaning.svg",
    bgClass: "bg-tint-sky",
  },
  {
    id: "painting",
    name: "Painting",
    svgPath: "/svg/services/painting.svg",
    bgClass: "bg-tint-peach",
  },
  {
    id: "carpentry",
    name: "Carpentry",
    svgPath: "/svg/services/carpentry.svg",
    bgClass: "bg-tint-carpentry",
  },
  {
    id: "other-services",
    name: "Other services",
    svgPath: "/svg/services/other-services.svg",
    bgClass: "bg-tint-neutral",
  },
];

export const MORE_FEATURES: MoreFeatureItem[] = [
  {
    id: "keep-in-touch",
    title: "Keep in touch",
    description: "Talk to a worker about your request in the app.",
    iconPath: "/svg/icons/keep-in-touch.svg",
    iconBgClass: "bg-lavender",
  },
  {
    id: "make-it-accessible",
    title: "Make it accessible",
    description: "Choose a language and adjust how you use Savant.",
    iconPath: "/svg/icons/make-accessible.svg",
    iconBgClass: "bg-tint-mint",
  },
  {
    id: "get-help-when-needed",
    title: "Get help when needed",
    description: "Find support for questions about your account or a job.",
    iconPath: "/svg/icons/support-help.svg",
    iconBgClass: "bg-tint-warm",
  },
];

// Illustrative use cases per Figma publication notes (not customer testimonials)
export const ILLUSTRATIVE_USE_CASES: UseCaseStory[] = [
  {
    id: "households",
    audience: "For households",
    title: "Get your generator fixed.",
    description: "Request help and compare offers before choosing a worker.",
    imagePath: "/images/photos/story-households.png",
    imageAlt: "Household technician repairing a generator",
  },
  {
    id: "professionals",
    audience: "For skilled professionals",
    title: "Make your skills visible.",
    description: "Build a profile and receive requests that match your skills.",
    imagePath: "/images/photos/story-professionals.png",
    imageAlt: "Skilled professional smiling in workshop",
  },
  {
    id: "busy-customers",
    audience: "For busy customers",
    title: "Find help on your schedule.",
    description: "Choose a time and share the details of what needs doing.",
    imagePath: "/images/photos/story-customers.png",
    imageAlt: "Customer scheduling a home service appointment",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-is-savant",
    question: "What is Savant?",
    answer:
      "Savant helps you find local workers, request services and compare offers before you choose a professional.",
  },
  {
    id: "how-to-find-worker",
    question: "How do I find a worker?",
    answer:
      "Browse local professionals by service category and area, or submit a request describing what needs doing to receive offers you can compare.",
  },
  {
    id: "choose-specific-professional",
    question: "Can I choose a specific professional?",
    answer:
      "Yes. When you already know who you want to work with, you can review their profile and send a direct booking request.",
  },
  {
    id: "how-workers-verified",
    question: "How are workers verified?",
    answer:
      "Worker profiles display their completed identity-check status, service details, and work history so you can review who you are hiring beforehand.",
  },
  {
    id: "protected-payments",
    question: "How will protected payments work?",
    answer:
      "Protected payments are planned for a future release: you will review the agreed price before paying through Savant, check the completed work, and release payment once satisfied.",
  },
  {
    id: "join-as-professional",
    question: "Can I join as a professional?",
    answer:
      "Yes. Skilled professionals can build a profile, showcase their services, receive local service requests, and manage offers in one place.",
  },
  {
    id: "need-support",
    question: "What if I need support?",
    answer:
      "You can reach Savant support in the app for help with your account, a service request, or reporting an issue with a job.",
  },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Product",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "Find workers", href: "#find-workers" },
      { label: "For professionals", href: "#for-professionals" },
      { label: "Safety", href: "#safety" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Help centre", href: "#faq" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact us", href: "#get-the-app" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Savant", href: "#how-it-works" },
      { label: "Privacy", href: "#get-the-app" },
      { label: "Terms", href: "#get-the-app" },
    ],
  },
];

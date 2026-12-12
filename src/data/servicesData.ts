export interface ServicePackage {
  id: string;
  title: string;
  priceLabel: string;
  features: string[];
  calculatorTypeId: string;
}

export interface CalculatorProjectType {
  id: string;
  label: string;
  basePriceKes: number;
  description: string;
}

export interface CalculatorFeature {
  id: string;
  label: string;
  priceKes: number;
}

export interface CurrencyOption {
  code: "USD" | "EUR" | "GBP";
  label: string;
  kesPerUnit: number;
}

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "essential-website",
    title: "Essential Website",
    priceLabel: "Starting at 30,000 KES",
    features: [
      "Up to 5 Pages",
      "Responsive Design",
      "Basic SEO Setup",
      "Contact Form",
    ],
    calculatorTypeId: "website",
  },
  {
    id: "ecommerce-platform",
    title: "E-Commerce Platform",
    priceLabel: "Starting at 50,000 KES",
    features: [
      "Full Store Setup",
      "M-Pesa / Paystack Integration",
      "Product Management System",
      "Secure Checkout",
    ],
    calculatorTypeId: "ecommerce",
  },
  {
    id: "support-retainer",
    title: "IT & Systems Retainer",
    priceLabel: "From 30,000 KES / mo",
    features: [
      "System Monitoring",
      "On-Call Technical Support",
      "Security Audits",
      "Software Updates",
    ],
    calculatorTypeId: "webapp",
  },
];

export const CALCULATOR_PROJECT_TYPES: CalculatorProjectType[] = [
  {
    id: "website",
    label: "Standard Website",
    basePriceKes: 30000,
    description: "Editorial or business site up to 5 pages",
  },
  {
    id: "webapp",
    label: "Custom Web App / POS",
    basePriceKes: 40000,
    description: "Tailored operational software or PWA",
  },
  {
    id: "ecommerce",
    label: "E-Commerce Store",
    basePriceKes: 80000,
    description: "Full storefront, inventory & checkout",
  },
];

export const CALCULATOR_FEATURES: CalculatorFeature[] = [
  { id: "cms", label: "CMS / Blog", priceKes: 30000 },
  { id: "auth", label: "User Accounts & Auth", priceKes: 50000 },
  { id: "animation", label: "Advanced Animations (Lenis + GSAP)", priceKes: 20000 },
  { id: "api", label: "3rd-Party API / M-Pesa / WhatsApp AI", priceKes: 25000 },
];

export const CURRENCY_OPTIONS: CurrencyOption[] = [
  { code: "USD", label: "USD - US Dollar", kesPerUnit: 150 },
  { code: "EUR", label: "EUR - Euro", kesPerUnit: 176.47 },
  { code: "GBP", label: "GBP - British Pound", kesPerUnit: 200 },
];

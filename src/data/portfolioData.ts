export interface MediaSlide {
  type: "video" | "image";
  src: string;
  poster?: string;
  label: string;
}

export interface Project {
  id: string;
  number: string;
  name: string;
  line: string;
  category: string;
  liveUrl: string;
  mediaUrl?: string;
  stack?: string[];
  architecture?: string;
  slides: MediaSlide[];
}

export const PERSONAL_INFO = {
  name: "Gift Mukhwana",
  title: "Full-Stack Developer & Systems Builder",
  headline: "From nothing, a system. Built to endure.",
  tagline:
    "WhatsApp AI Business Assistant, privacy-first health apps, offline POS engines, and M-Pesa checkouts.",
  location: "Nairobi, Kenya · Remote Worldwide",
  phone: "0769047490",
  phoneFormatted: "+254 769 047 490",
  email: "giftmukhwana@gmail.com",
  github: "github.com/zawadi-web",
  githubUrl: "https://github.com/zawadi-web",
  whatsappUrl:
    "https://wa.me/254769047490?text=Hi%20Gift,%20I'd%20like%20to%20enquire%20about%20your%20software%20development%20services.",
};

export const SOLUTIONS: Project[] = [
  {
    id: "bloom",
    number: "01",
    name: "BLOOM",
    line: "Privacy-first cycle & fertility intelligence.",
    category: "AI & Health",
    liveUrl: "https://bloom-alpha-two.vercel.app/",
    mediaUrl: "https://bloom-alpha-two.vercel.app/promo",
    stack: ["Next.js", "TypeScript", "Companion AI", "Local-First Privacy"],
    architecture:
      "Privacy-first cycle & fertility tracking engine paired with an embedded companion AI assistant.",
    slides: [
      {
        type: "video",
        src: "/media/bloom/bloom-showcase.mp4",
        poster: "/media/bloom/bloom-showcase.jpg",
        label: "Product Showcase",
      },
      {
        type: "image",
        src: "/media/bloom/bloom-showcase.jpg",
        label: "Launch Poster",
      },
      {
        type: "video",
        src: "/media/bloom/bloom-companion-promo.mp4",
        poster: "/media/bloom/bloom-companion-poster.jpg",
        label: "Companion AI",
      },
      {
        type: "image",
        src: "/media/bloom/bloom-companion-poster.jpg",
        label: "Companion Poster",
      },
    ],
  },
  {
    id: "whatsapp-ai-assistant",
    number: "02",
    name: "WhatsApp AI Business Assistant",
    line: "24/7 bilingual WhatsApp business assistant.",
    category: "WhatsApp AI",
    liveUrl: "https://whatsapp-ai-business-assistant-zeta.vercel.app/",
    mediaUrl: "https://whatsapp-ai-business-assistant-zeta.vercel.app/media",
    stack: ["WhatsApp Cloud API", "Bilingual AI (EN/SW)", "Next.js", "Live Inventory"],
    architecture:
      "24/7 bilingual English & Kiswahili WhatsApp assistant grounded in live catalog and order state.",
    slides: [
      {
        type: "video",
        src: "/media/rada-ai/brag.mp4",
        poster: "/media/rada-ai/brag.jpg",
        label: "Launch Reel",
      },
      {
        type: "image",
        src: "/media/rada-ai/brag.jpg",
        label: "Operations Poster",
      },
    ],
  },
  {
    id: "rada-social",
    number: "03",
    name: "Rada Social",
    line: "Intention-first verified social matching.",
    category: "Web App",
    liveUrl: "https://rada-app-z5tx.vercel.app/",
    stack: ["Next.js", "TypeScript", "Verified Profiles", "Real-Time Matching"],
    architecture:
      "Intention-driven social matching platform engineered around verified profiles and clear relationship goals.",
    slides: [
      {
        type: "image",
        src: "/media/rada-poster.jpg",
        label: "Rada Mobile Poster",
      },
      {
        type: "video",
        src: "/media/rada-social.mp4",
        poster: "/media/rada-social.jpg",
        label: "Product Walkthrough",
      },
      {
        type: "image",
        src: "/media/rada-social.jpg",
        label: "Key Visual",
      },
    ],
  },
  {
    id: "express-ride",
    number: "04",
    name: "Express Ride",
    line: "Mombasa safari fleet & WhatsApp dispatch.",
    category: "Fleet Booking",
    liveUrl: "https://www.express-ride-and-safari.co.ke/",
    stack: ["Next.js", "WhatsApp Dispatch", "M-Pesa / Booking Flow", "SEO"],
    architecture:
      "Mombasa fleet & safari booking platform with instant WhatsApp dispatch and streamlined reservation flows.",
    slides: [
      {
        type: "video",
        src: "/media/express-ride.mp4",
        poster: "/media/express-ride.jpg",
        label: "Safari Fleet Film",
      },
      {
        type: "image",
        src: "/media/express-ride.jpg",
        label: "Fleet Poster",
      },
    ],
  },
  {
    id: "genesis-pos",
    number: "05",
    name: "Genesis POS",
    line: "Sub-15ms offline-first retail checkout.",
    category: "Retail PWA",
    liveUrl: "https://genesis-minimart-pos.vercel.app/",
    stack: ["Offline-First PWA", "IndexedDB", "TypeScript", "Receipt Printing"],
    architecture:
      "Sub-15ms retail checkout engine built to keep ringing sales offline and sync seamlessly when reconnected.",
    slides: [
      {
        type: "image",
        src: "/images/genesis-pos.jpg",
        label: "Countertop Terminal",
      },
    ],
  },
  {
    id: "eska",
    number: "06",
    name: "ESKA Metal",
    line: "Structural steel commercial web platform.",
    category: "Static Web",
    liveUrl: "https://eskametalworks.co.ke/",
    stack: ["Next.js", "Tailwind CSS", "Static Edge Delivery", "SEO"],
    architecture:
      "High-contrast industrial storefront engineered for fast edge delivery, project quoting, and local search.",
    slides: [
      {
        type: "image",
        src: "/images/eska-steel.jpg",
        label: "Fabrication Workshop",
      },
    ],
  },
];

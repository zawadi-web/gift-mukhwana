export interface Project {
  id: string;
  number: string;
  name: string;
  line: string;
  category: string;
  liveUrl?: string;
  mediaUrl?: string;
  videoUrl?: string;
  posterUrl?: string;
  imageUrl?: string;
}

export const PERSONAL_INFO = {
  name: "Gift Mukhwana",
  title: "Full-Stack Developer & Systems Builder",
  headline: "From nothing, a system. Built to endure.",
  tagline:
    "AI WhatsApp assistants, privacy-first health apps, offline POS engines, and M-Pesa checkouts.",
  location: "Nairobi, Kenya · Remote Worldwide",
  phone: "0769047490",
  phoneFormatted: "+254 769 047 490",
  email: "giftmukhwana@gmail.com",
  github: "github.com/zawadi-web",
  githubUrl: "https://github.com/zawadi-web",
  whatsappUrl:
    "https://wa.me/254769047490?text=Hi%20Gift,%20I'd%20like%20to%20discuss%20a%20software%20project.",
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
    videoUrl: "https://bloom-alpha-two.vercel.app/promo/bloom-showcase.mp4",
    posterUrl:
      "https://bloom-alpha-two.vercel.app/promo/bloom-whatsapp-poster.jpg",
  },
  {
    id: "rada-ai",
    number: "02",
    name: "RADA AI",
    line: "24/7 bilingual WhatsApp business assistant.",
    category: "WhatsApp AI",
    liveUrl: "https://whatsapp-ai-business-assistant-zeta.vercel.app/",
    mediaUrl: "https://whatsapp-ai-business-assistant-zeta.vercel.app/media",
    videoUrl:
      "https://whatsapp-ai-business-assistant-zeta.vercel.app/marketing/rada-ai-landscape-15s.mp4",
    posterUrl:
      "https://whatsapp-ai-business-assistant-zeta.vercel.app/marketing/feed-square-1-before-after.png",
  },
  {
    id: "genesis-pos",
    number: "03",
    name: "Genesis POS",
    line: "Sub-15ms offline-first retail checkout.",
    category: "Retail PWA",
    imageUrl: "/images/genesis-pos.jpg",
  },
  {
    id: "rada-social",
    number: "04",
    name: "Rada Social",
    line: "Intention-first verified social matching.",
    category: "Web App",
    videoUrl: "/media/rada-social.mp4",
    posterUrl: "/media/rada-social.jpg",
  },
  {
    id: "express-ride",
    number: "05",
    name: "Express Ride",
    line: "Mombasa safari fleet & WhatsApp dispatch.",
    category: "Fleet Booking",
    videoUrl: "/media/express-ride.mp4",
    posterUrl: "/media/express-ride.jpg",
  },
  {
    id: "eska",
    number: "06",
    name: "ESKA Metal",
    line: "Structural steel commercial web platform.",
    category: "Static Web",
    imageUrl: "/images/eska-steel.jpg",
  },
];

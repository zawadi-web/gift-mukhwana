import { NextResponse } from "next/server";
import { PERSONAL_INFO, SOLUTIONS } from "@/data/portfolioData";
import {
  CALCULATOR_FEATURES,
  CALCULATOR_PROJECT_TYPES,
  CURRENCY_OPTIONS,
  SERVICE_PACKAGES,
} from "@/data/servicesData";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface ActionLink {
  label: string;
  href: string;
  external?: boolean;
}

// Per-IP sliding window rate limiter: 20 requests per 10 minutes
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 20;
const rateLimitStore = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return false;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim() || "unknown";
  return request.headers.get("x-real-ip") ?? "unknown";
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function buildSystemPrompt(): string {
  const projectSummary = SOLUTIONS.map(
    (p) => `- ${p.number} ${p.name} (${p.category}): ${p.line} Live: ${p.liveUrl}`
  ).join("\n");

  const packageSummary = SERVICE_PACKAGES.map(
    (pkg) => `- ${pkg.title}: ${pkg.priceLabel} (${pkg.features.join(", ")})`
  ).join("\n");

  const calcTypes = CALCULATOR_PROJECT_TYPES.map(
    (t) => `- ${t.label}: ${t.basePriceKes.toLocaleString()} KES (${t.description})`
  ).join("\n");

  const calcFeatures = CALCULATOR_FEATURES.map(
    (f) => `- ${f.label}: +${f.priceKes.toLocaleString()} KES`
  ).join("\n");

  const currencies = CURRENCY_OPTIONS.map(
    (c) => `${c.code} (1 ${c.code} = ${c.kesPerUnit} KES)`
  ).join(", ");

  return [
    `You are the Studio Concierge AI for ${PERSONAL_INFO.name} (${PERSONAL_INFO.title}), based in ${PERSONAL_INFO.location}.`,
    `Answer concisely (2-4 sentences max unless asked for a breakdown), warmly, and accurately using ONLY the facts below.`,
    `Never invent projects, prices, or credentials.`,
    ``,
    `PORTFOLIO PROJECTS:`,
    projectSummary,
    ``,
    `SERVICE PACKAGES:`,
    packageSummary,
    ``,
    `INTERACTIVE RATE CALCULATOR (/services#calculator):`,
    `Base Project Types:\n${calcTypes}`,
    `Add-On Features:\n${calcFeatures}`,
    `Supported Currencies: KES, ${currencies}. Estimates include a +/-15% scope range.`,
    ``,
    `TECH STACK:`,
    `Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Lenis Smooth Scroll + GSAP ScrollTrigger, M-Pesa Daraja STK Push, Paystack, WhatsApp Business AI, Offline-first POS.`,
    ``,
    `CONTACT:`,
    `- Dedicated Work Showcase: /work`,
    `- Interactive Quote Calculator: /services#calculator`,
    `- WhatsApp: ${PERSONAL_INFO.phoneFormatted} (${PERSONAL_INFO.whatsappUrl})`,
    `- Email: ${PERSONAL_INFO.email}`,
  ].join("\n");
}

function buildFallbackReply(userText: string): {
  reply: string;
  links: ActionLink[];
} {
  const q = userText.toLowerCase();

  if (
    q.includes("price") ||
    q.includes("rate") ||
    q.includes("cost") ||
    q.includes("budget") ||
    q.includes("quote") ||
    q.includes("kes") ||
    q.includes("usd") ||
    q.includes("how much")
  ) {
    return {
      reply:
        "Essential Websites start at 30,000 KES (~$200 USD), Custom Web Apps / POS start at 40,000 KES, and E-Commerce Platforms start at 50,000–80,000 KES. You can toggle add-ons like CMS (+30k), Auth (+50k), Lenis + GSAP motion (+20k), or M-Pesa / WhatsApp AI (+25k) in KES, USD, EUR, or GBP on the Rate Card.",
      links: [
        { label: "Open Rate Calculator", href: "/services#calculator" },
        { label: "Chat on WhatsApp", href: PERSONAL_INFO.whatsappUrl, external: true },
      ],
    };
  }

  if (
    q.includes("project") ||
    q.includes("work") ||
    q.includes("portfolio") ||
    q.includes("bloom") ||
    q.includes("whatsapp") ||
    q.includes("rada") ||
    q.includes("safari") ||
    q.includes("genesis") ||
    q.includes("pos") ||
    q.includes("eska")
  ) {
    const matched = SOLUTIONS.find(
      (p) =>
        q.includes(p.id) ||
        q.includes(p.name.toLowerCase()) ||
        (p.id === "whatsapp-ai-assistant" && q.includes("whatsapp"))
    );
    if (matched) {
      return {
        reply: `${matched.name} (${matched.category}) — ${matched.line} You can preview its product reel on /work or launch the live production app directly.`,
        links: [
          { label: `Launch ${matched.name}`, href: matched.liveUrl, external: true },
          { label: "View All Work", href: "/work" },
        ],
      };
    }

    return {
      reply:
        "Gift has shipped 6 production systems across AI & Health (BLOOM), WhatsApp AI Business Assistant, Social (Rada), Travel & M-Pesa (Express Ride & Safari), Offline Retail POS (Genesis Minimart), and Industrial Fabrication (ESKA Metal Works). Explore all of them with video previews and live launch links on /work.",
      links: [
        { label: "Explore /work", href: "/work" },
        { label: "Get a Quote", href: "/services#calculator" },
      ],
    };
  }

  if (
    q.includes("contact") ||
    q.includes("hire") ||
    q.includes("whatsapp") ||
    q.includes("call") ||
    q.includes("email") ||
    q.includes("book")
  ) {
    return {
      reply: `You can reach Gift directly on WhatsApp at ${PERSONAL_INFO.phoneFormatted}, email ${PERSONAL_INFO.email}, or configure your project scope in the interactive calculator to send a brief immediately.`,
      links: [
        { label: "Message on WhatsApp", href: PERSONAL_INFO.whatsappUrl, external: true },
        { label: "Open Quote Builder", href: "/services#calculator" },
      ],
    };
  }

  if (
    q.includes("stack") ||
    q.includes("tech") ||
    q.includes("lenis") ||
    q.includes("gsap") ||
    q.includes("next") ||
    q.includes("mpesa") ||
    q.includes("m-pesa")
  ) {
    return {
      reply:
        "Every build is engineered with Next.js (App Router), React, TypeScript, and Lenis + GSAP ScrollTrigger for tactile smooth scrolling, paired with production integrations like M-Pesa Daraja STK Push, Paystack, and bilingual WhatsApp AI assistants.",
      links: [
        { label: "See Live Work", href: "/work" },
        { label: "View Services", href: "/services" },
      ],
    };
  }

  return {
    reply:
      "I'm Gift Mukhwana's Studio Assistant. Ask me about his 6 live projects (BLOOM, WhatsApp AI Assistant, Rada, Express Ride, Genesis POS, ESKA), development rates in KES/USD/EUR/GBP, or his Next.js + Lenis + M-Pesa engineering stack.",
    links: [
      { label: "Browse /work", href: "/work" },
      { label: "Calculate Rates", href: "/services#calculator" },
      { label: "WhatsApp Gift", href: PERSONAL_INFO.whatsappUrl, external: true },
    ],
  };
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many messages. Please wait a few minutes or reach out on WhatsApp." },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || !Array.isArray(body.messages)) {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const sanitizedMessages: ChatMessage[] = body.messages
      .slice(-10)
      .map((m: unknown) => {
        const msg = (m ?? {}) as Record<string, unknown>;
        return {
          role: msg.role === "assistant" ? "assistant" : "user",
          content: sanitizeText(msg.content, 800),
        };
      })
      .filter((m: ChatMessage) => m.content.length > 0);

    const lastUserMessage = [...sanitizedMessages]
      .reverse()
      .find((m) => m.role === "user");

    if (!lastUserMessage) {
      return NextResponse.json(
        { error: "Please enter a question." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();

    if (apiKey) {
      try {
        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(
            apiKey
          )}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              systemInstruction: {
                parts: [{ text: buildSystemPrompt() }],
              },
              contents: sanitizedMessages.map((m) => ({
                role: m.role === "assistant" ? "model" : "user",
                parts: [{ text: m.content }],
              })),
              generationConfig: {
                temperature: 0.4,
                maxOutputTokens: 320,
              },
            }),
            signal: AbortSignal.timeout(12000),
          }
        );

        if (geminiRes.ok) {
          const data = await geminiRes.json();
          const text =
            data?.candidates?.[0]?.content?.parts
              ?.map((p: { text?: string }) => p.text ?? "")
              .join("")
              .trim() ?? "";

          if (text) {
            const fallback = buildFallbackReply(lastUserMessage.content);
            return NextResponse.json({
              reply: text,
              mode: "gemini",
              links: fallback.links,
            });
          }
        }
      } catch {
        // Fall through cleanly to grounded concierge fallback
      }
    }

    const fallback = buildFallbackReply(lastUserMessage.content);
    return NextResponse.json({
      reply: fallback.reply,
      mode: "concierge",
      links: fallback.links,
    });
  } catch {
    return NextResponse.json(
      { error: "Assistant unavailable. Please try again or use WhatsApp." },
      { status: 500 }
    );
  }
}

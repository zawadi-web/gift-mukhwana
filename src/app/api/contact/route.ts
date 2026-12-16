import { NextResponse } from "next/server";

// Simple sliding-window in-memory rate limiter per IP (5 requests / 10 minutes)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    requestLog.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  requestLog.set(ip, timestamps);
  return false;
}

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n\0]/g, " ").trim().slice(0, maxLen);
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { success: false, error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.json();
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const name = cleanString((body as Record<string, unknown>).name, 120);
    const email = cleanString((body as Record<string, unknown>).email, 180);
    const organization = cleanString(
      (body as Record<string, unknown>).organization,
      160
    );
    const serviceNeeded = cleanString(
      (body as Record<string, unknown>).serviceNeeded,
      120
    );
    const estimatedBudget = cleanString(
      (body as Record<string, unknown>).estimatedBudget,
      120
    );
    const rawMessage = (body as Record<string, unknown>).message;
    const message =
      typeof rawMessage === "string"
        ? rawMessage.replace(/\0/g, "").trim().slice(0, 3000)
        : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const accessKey =
      process.env.WEB3FORMS_ACCESS_KEY?.trim() ||
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();

    if (!accessKey) {
      return NextResponse.json(
        { success: false, error: "Contact service is not configured." },
        { status: 500 }
      );
    }

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        name,
        email,
        subject: `New Project Inquiry from ${name} (${serviceNeeded || "General"})`,
        from_name: `${name} via Gift Mukhwana Website`,
        message: `
NEW PROJECT INQUIRY DETAILS:
------------------------------------------
Client Name: ${name}
Client Email: ${email}
Business / Organization: ${organization || "N/A"}
Service Requested: ${serviceNeeded || "N/A"}
Estimated Budget: ${estimatedBudget || "N/A"}

Project Overview & Requirements:
${message}
------------------------------------------
Sent from Gift Mukhwana Portfolio Website
        `,
      }),
    });

    const data = await res.json();

    if (!res.ok || !data?.success) {
      return NextResponse.json(
        { success: false, error: "Unable to dispatch inquiry right now." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      dispatched: true,
    });
  } catch (error) {
    console.error("API contact error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error sending inquiry." },
      { status: 500 }
    );
  }
}

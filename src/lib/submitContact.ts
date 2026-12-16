export interface ContactSubmissionInput {
  name: string;
  email: string;
  organization?: string;
  serviceNeeded?: string;
  estimatedBudget?: string;
  message: string;
}

export interface ContactSubmissionResult {
  ok: boolean;
  error?: string;
}

/**
 * Validates and rate-limits the inquiry via /api/contact, then dispatches
 * directly from the browser to Web3Forms so Cloudflare bot checks pass.
 */
export async function submitContact(
  input: ContactSubmissionInput
): Promise<ContactSubmissionResult> {
  try {
    const apiRes = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });

    const apiData = await apiRes.json().catch(() => null);
    if (!apiRes.ok || !apiData?.success || !apiData?.relay?.payload) {
      return {
        ok: false,
        error:
          apiData?.error ||
          "Could not validate inquiry. Please message on WhatsApp.",
      };
    }

    const web3Res = await fetch(apiData.relay.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(apiData.relay.payload),
    });

    const web3Data = await web3Res.json().catch(() => null);
    if (!web3Res.ok || !web3Data?.success) {
      return {
        ok: false,
        error:
          web3Data?.message ||
          "Email delivery service rejected the request. Please message on WhatsApp.",
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Network error sending inquiry. Please try WhatsApp instead.",
    };
  }
}

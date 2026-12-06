import { NextRequest, NextResponse } from "next/server";

const LISTMONK_URL = "https://linkmonk.miracleflow.agency/api/public/subscription";
const LIST_UUID = "19a572fb-027a-4248-bfea-9f771b4ddb43";

// Rate limiter: 3 attempts per IP per 10 min.
// Capped at 10 000 entries so a flood of unique IPs can't exhaust memory.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 3;
const MAX_IPS = 10_000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (timestamps.length >= MAX_HITS) return true;
  // Evict the oldest entry when the map is full and this is a new IP.
  if (!hits.has(ip) && hits.size >= MAX_IPS) {
    hits.delete(hits.keys().next().value!);
  }
  hits.set(ip, [...timestamps, now]);
  return false;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  // Vercel supplies the client IP in a request header.
  const forwardedFor = req.headers.get("x-vercel-forwarded-for") ?? req.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { message: "Too many requests. Try again later." },
      { status: 429 }
    );
  }

  let body: { email?: unknown; name?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  const name  = typeof body.name  === "string" ? body.name.trim().slice(0, 100) : "";

  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return NextResponse.json({ message: "Valid email is required." }, { status: 400 });
  }

  const res = await fetch(LISTMONK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email,
      name: name || email,
      status: "enabled",
      list_uuids: [LIST_UUID],
      preconfirm_subscriptions: true,
    }),
  });

  const data = await res.json().catch(() => ({}));
  return NextResponse.json(data, { status: res.status });
}

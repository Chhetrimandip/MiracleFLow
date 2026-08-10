import { NextRequest, NextResponse } from "next/server";

const LISTMONK_URL = "https://linkmonk.miracleflow.agency/api/public/subscription";
const LIST_UUID = "19a572fb-027a-4248-bfea-9f771b4ddb43";

// Simple in-memory rate limiter: max 3 attempts per IP per 10 minutes.
// Resets on cold start — good enough to stop casual spam on a signup form.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 3;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (timestamps.length >= MAX_HITS) return true;
  hits.set(ip, [...timestamps, now]);
  return false;
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { message: "Too many requests. Try again later." },
      { status: 429 }
    );
  }

  const { email, name } = await req.json();

  if (!email || typeof email !== "string") {
    return NextResponse.json({ message: "Email is required." }, { status: 400 });
  }

  const res = await fetch(LISTMONK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: email.trim(),
      name: name?.trim() || email.trim(),
      status: "enabled",
      list_uuids: [LIST_UUID],
      preconfirm_subscriptions: true,
    }),
  });

  const body = await res.json().catch(() => ({}));
  return NextResponse.json(body, { status: res.status });
}

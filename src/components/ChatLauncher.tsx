
"use client";

import { useCallback, useEffect, useState } from "react";

declare global {
  interface Window {
    chatwootSettings?: Record<string, unknown>;
    chatwootSDK?: { run: (config: { websiteToken: string; baseUrl: string }) => void };
    $chatwoot?: { toggle: (state?: "open" | "close") => void };
  }
}

const CHATWOOT_BASE_URL = "https://chat.madnip.dpdns.org";
const CHATWOOT_TOKEN = "SrPCrVDHL9nW7PhDFUBzCF8E";
const BUBBLE_DISMISSED_KEY = "mf-chat-cta-dismissed";

export default function ChatLauncher() {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [showCta, setShowCta] = useState(false);

  useEffect(() => {
    // Hide Chatwoot's stock bubble; the mascot below is the launcher.
    window.chatwootSettings = { hideMessageBubble: true, position: "right" };

    const script = document.createElement("script");
    script.src = `${CHATWOOT_BASE_URL}/packs/js/sdk.js`;
    script.async = true;
    script.onload = () => {
      window.chatwootSDK?.run({ websiteToken: CHATWOOT_TOKEN, baseUrl: CHATWOOT_BASE_URL });
    };
    document.body.appendChild(script);

    const onReady = () => setReady(true);
    const onOpened = () => setOpen(true);
    const onClosed = () => setOpen(false);
    window.addEventListener("chatwoot:ready", onReady);
    window.addEventListener("chatwoot:opened", onOpened);
    window.addEventListener("chatwoot:closed", onClosed);
    return () => {
      window.removeEventListener("chatwoot:ready", onReady);
      window.removeEventListener("chatwoot:opened", onOpened);
      window.removeEventListener("chatwoot:closed", onClosed);
    };
  }, []);

  useEffect(() => {
    if (sessionStorage.getItem(BUBBLE_DISMISSED_KEY)) return;
    const timer = setTimeout(() => setShowCta(true), 3500);
    return () => clearTimeout(timer);
  }, []);

  const dismissCta = useCallback(() => {
    setShowCta(false);
    sessionStorage.setItem(BUBBLE_DISMISSED_KEY, "1");
  }, []);

  const toggleChat = useCallback(() => {
    if (!ready) return;
    window.$chatwoot?.toggle();
    setOpen((prev) => !prev);
    dismissCta();
  }, [ready, dismissCta]);

  return (
    <div className="mf-chat-launcher fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {showCta && !open && (
        <div
          className="mf-chat-cta relative flex items-center gap-2 rounded-2xl rounded-br-sm border px-4 py-3"
          style={{
            backgroundColor: "var(--color-bone)",
            borderColor: "var(--color-clay)",
            color: "var(--color-ink)",
          }}
          role="status"
        >
          <p className="font-sans text-sm font-medium leading-snug">
            Questions? Hit us up —<br />
            we answer fast.
          </p>
          <button
            type="button"
            onClick={dismissCta}
            aria-label="Dismiss chat prompt"
            className="ml-1 -mr-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs opacity-50 transition-opacity hover:opacity-100"
            style={{ color: "var(--color-ink)" }}
          >
            ✕
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={toggleChat}
        aria-label={open ? "Close chat" : "Chat with us"}
        disabled={!ready}
        className="mf-chat-mascot group relative h-16 w-16 rounded-full transition-transform duration-200 ease-out hover:scale-105 active:scale-95 disabled:cursor-wait"
      >
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          {/* The automation node from the logo, awake and happy */}
          <circle cx="32" cy="32" r="30" fill="var(--color-vermillion)" />
          {open ? (
            <g stroke="var(--color-bone)" strokeWidth="4" strokeLinecap="round" fill="none">
              {/* Content, closed eyes while the chat is open */}
              <path d="M18 30 q5 5 10 0" />
              <path d="M36 30 q5 5 10 0" />
              <path d="M26 42 q6 5 12 0" />
            </g>
          ) : (
            <g className="mf-chat-face">
              <g className="mf-chat-eyes">
                <ellipse cx="23" cy="29" rx="5" ry="6.5" fill="var(--color-bone)" />
                <ellipse cx="41" cy="29" rx="5" ry="6.5" fill="var(--color-bone)" />
                <circle cx="24" cy="30.5" r="2.6" fill="var(--color-ink)" />
                <circle cx="42" cy="30.5" r="2.6" fill="var(--color-ink)" />
                {/* Catchlights: the warmth is in the sparkle */}
                <circle cx="25" cy="29.5" r="1" fill="var(--color-bone)" />
                <circle cx="43" cy="29.5" r="1" fill="var(--color-bone)" />
              </g>
              <path
                d="M25 42 q7 6 14 0"
                stroke="var(--color-bone)"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          )}
        </svg>
      </button>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

const SHOW_DELAY_MS = 5000;

export default function NewsletterPopup() {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [msg, setMsg] = useState<{ text: string; ok: boolean } | null>(null);
  const [loading, setLoading] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (localStorage.getItem("nl_subscribed")) return;
    const t = setTimeout(() => setVisible(true), SHOW_DELAY_MS);
    return () => clearTimeout(t);
  }, []);

  function close() {
    setVisible(false);
  }

  function handleOverlayClick(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === overlayRef.current) close();
  }

  async function handleSubmit() {
    if (!email.trim()) {
      setMsg({ text: "Please enter your email.", ok: false });
      return;
    }
    setLoading(true);
    setMsg(null);
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), name: name.trim() }),
      });
      if (res.ok) {
        setMsg({ text: "You're subscribed!", ok: true });
        localStorage.setItem("nl_subscribed", "1");
        setTimeout(() => setVisible(false), 2000);
      } else {
        const err = await res.json().catch(() => ({}));
        setMsg({ text: (err as { message?: string }).message || "Something went wrong.", ok: false });
      }
    } catch {
      setMsg({ text: "Network error. Please try again.", ok: false });
    } finally {
      setLoading(false);
    }
  }

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(28,23,20,0.6)",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "var(--color-bone)",
          borderRadius: "16px",
          padding: "2.25rem 2rem",
          maxWidth: "420px",
          width: "90%",
          position: "relative",
          border: "1px solid var(--color-clay)",
          fontFamily: "var(--font-hanken-grotesk), sans-serif",
        }}
      >
        {/* Close */}
        <button
          onClick={close}
          aria-label="Close"
          style={{
            position: "absolute",
            top: "1rem",
            right: "1.1rem",
            background: "none",
            border: "none",
            fontSize: "1.5rem",
            cursor: "pointer",
            color: "var(--color-ink)",
            opacity: 0.4,
            lineHeight: 1,
          }}
        >
          &times;
        </button>

        {/* Eyebrow */}
        <p
          style={{
            margin: "0 0 0.5rem",
            fontSize: "0.75rem",
            fontFamily: "var(--font-space-grotesk), sans-serif",
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--color-vermillion)",
          }}
        >
          Newsletter
        </p>

        <h2
          style={{
            margin: "0 0 0.6rem",
            fontSize: "1.45rem",
            fontFamily: "var(--font-space-grotesk), sans-serif",
            fontWeight: 700,
            color: "var(--color-ink)",
            lineHeight: 1.2,
          }}
        >
          Stay ahead of the curve.
        </h2>

        <p
          style={{
            margin: "0 0 1.5rem",
            color: "var(--color-ink)",
            opacity: 0.65,
            fontSize: "0.95rem",
            lineHeight: 1.5,
          }}
        >
          Practical automation tips — no filler. Straight to your inbox.
        </p>

        <input
          type="email"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          style={{
            width: "100%",
            padding: "0.65rem 0.9rem",
            border: "1.5px solid var(--color-clay)",
            borderRadius: "8px",
            fontSize: "0.95rem",
            background: "#fff",
            color: "var(--color-ink)",
            boxSizing: "border-box",
            marginBottom: "0.7rem",
            fontFamily: "inherit",
            outline: "none",
          }}
        />

        <input
          type="text"
          placeholder="Your name (optional)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            width: "100%",
            padding: "0.65rem 0.9rem",
            border: "1.5px solid var(--color-clay)",
            borderRadius: "8px",
            fontSize: "0.95rem",
            background: "#fff",
            color: "var(--color-ink)",
            boxSizing: "border-box",
            marginBottom: "1rem",
            fontFamily: "inherit",
            outline: "none",
          }}
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{
            width: "100%",
            padding: "0.75rem",
            background: loading ? "var(--color-clay)" : "var(--color-vermillion)",
            color: loading ? "var(--color-ink)" : "#fff",
            border: "none",
            borderRadius: "8px",
            fontSize: "1rem",
            fontWeight: 600,
            fontFamily: "var(--font-space-grotesk), sans-serif",
            cursor: loading ? "not-allowed" : "pointer",
            transition: "background 0.15s",
          }}
        >
          {loading ? "Subscribing…" : "Subscribe"}
        </button>

        {msg && (
          <p
            style={{
              marginTop: "0.8rem",
              fontSize: "0.875rem",
              color: msg.ok ? "#2d7a2d" : "var(--color-vermillion)",
              textAlign: "center",
            }}
          >
            {msg.text}
          </p>
        )}
      </div>
    </div>
  );
}

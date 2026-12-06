"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import Image from "next/image";
import Logo from "@/components/Logo";
import PolicyLinks from "@/components/PolicyLinks";

// Tech stack carousel data
interface TechTool {
  name: string;
  src: string;
  title: string;
  description: string;
  category: string;
}

const TECH_STACK: TechTool[] = [
  {
    name: "Twilio",
    src: "/twilio-svgrepo-com.svg",
    category: "Communications",
    title: "SMS & voice automation.",
    description: "We connect Twilio SMS and voice API directly to your CRM to trigger auto-responses and capture incoming requests in under 30 seconds."
  },
  {
    name: "Google Business",
    src: "/google-color-svgrepo-com.svg",
    category: "Local SEO",
    title: "Local search authority.",
    description: "We optimize and monitor your Google Maps presence to rank you first when local customers search for your services in your area."
  },
  {
    name: "OpenAI",
    src: "/openai-svgrepo-com.svg",
    category: "AI Intelligence",
    title: "RAG-powered query resolution.",
    description: "We build Retrieval-Augmented Generation pipelines that anchor every AI response to your proprietary data — so outputs are accurate, cited, and grounded in your actual business context."
  },
  {
    name: "n8n / Make",
    src: "/n8n.svg",
    category: "Orchestration",
    title: "n8n workflow architecture.",
    description: "We design multi-step n8n automation pipelines that orchestrate your entire customer journey — from lead capture to payment confirmation — with full observability and zero manual triggers."
  },
  {
    name: "Webflow",
    src: "/tech-webflow.svg",
    category: "Frontend",
    title: "High-conversion storefronts.",
    description: "We build fast, responsive, and SEO-optimized sites that direct visitors straight to your booking and checkout channel."
  },
  {
    name: "Next.js",
    src: "/nextjs-icon-svgrepo-com.svg",
    category: "Web Applications",
    title: "Enterprise-scale portals.",
    description: "For booking portals, customer dashboards, or apps that require custom database integration, speed, and long-term scaling."
  },
  {
    name: "Python",
    src: "/python-svgrepo-com.svg",
    category: "Backend Logic",
    title: "Custom logical core.",
    description: "We write specialized backend code to handle complex data parsing, API syncs, and custom business workflow calculations."
  },
  {
    name: "Stripe",
    src: "/stripe-svgrepo-com.svg",
    category: "Payments",
    title: "Frictionless checkout.",
    description: "We integrate Stripe for automated deposit collection and card transactions, securing revenue before appointments are scheduled."
  }
];

export default function Home() {
  const [calendlyUrl] = useState(
    "https://calendly.com/chhetrimandip91?hide_gdpr_banner=1&background_color=1c1714&text_color=f4efe6&primary_color=ee4a24"
  );
  
  // Refs for scroll elements
  const spineRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const servicesWrapRef = useRef<HTMLDivElement>(null);
  const heroNodeRef = useRef<SVGCircleElement>(null);

  // Carousel state
  const [activeTechIdx, setActiveTechIdx] = useState(0);

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTechIdx((prev) => (prev + 1) % TECH_STACK.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // SVG hero path drawing refs
  const heroLineTopRef = useRef<SVGPathElement>(null);
  const heroLineMidRef = useRef<SVGPathElement>(null);
  const heroLineBotRef = useRef<SVGPathElement>(null);
  const heroOutputRef = useRef<SVGPathElement>(null);

  // Stats ref
  const statRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Calendly load
  const [calendlyLoaded, setCalendlyLoaded] = useState(false);

  useEffect(() => {
    let rafId: number;
    let currentSvcIdx = -1;

    // 1. SVG drawing animation
    const animateLine = (el: SVGPathElement | null, delay: number) => {
      if (!el) return;
      const length = el.getTotalLength ? el.getTotalLength() : 450;
      el.style.strokeDasharray = `${length}`;
      el.style.strokeDashoffset = `${length}`;
      setTimeout(() => {
        el.style.transition = "stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1)";
        el.style.strokeDashoffset = "0";
      }, delay);
    };

    animateLine(heroLineTopRef.current, 100);
    animateLine(heroLineMidRef.current, 250);
    animateLine(heroLineBotRef.current, 400);
    animateLine(heroOutputRef.current, 600);

    if (heroNodeRef.current) {
      const node = heroNodeRef.current;
      node.style.transformBox = "fill-box";
      node.style.transformOrigin = "center";
      node.style.transform = "scale(0)";
      node.style.opacity = "0";
      setTimeout(() => {
        node.style.transition = "opacity 0.5s ease, transform 0.75s cubic-bezier(0.16, 1, 0.3, 1)";
        node.style.transform = "scale(1)";
        node.style.opacity = "1";
      }, 1500);
    }

    // 2. Intersection Observer for data-reveal animations
    const isMobile = window.innerWidth < 768;
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const delay = parseInt(el.dataset.delay || "0", 10);
          setTimeout(() => {
            el.style.opacity = "1";
            el.style.transform = "translate(0,0)";
          }, delay);
          revealObserver.unobserve(el);
        });
      },
      { threshold: 0.01, rootMargin: "50px 0px 0px 0px" }
    );

    document.querySelectorAll("[data-reveal]").forEach((el) => {
      const dir = el.getAttribute("data-reveal");
      const tx = dir === "right" ? (isMobile ? 20 : 52) : dir === "left" ? (isMobile ? -20 : -52) : 0;
      const ty = dir === "up" ? (isMobile ? 20 : 28) : 0;
      const htmlEl = el as HTMLElement;
      htmlEl.style.opacity = "0";
      htmlEl.style.transform = `translate(${tx}px,${ty}px)`;
      htmlEl.style.transition = "opacity 0.88s ease, transform 0.88s cubic-bezier(0.25, 0.46, 0.45, 0.94)";
      revealObserver.observe(el);
    });

    // 3. Stats Counter Animation
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !entry.target.getAttribute("data-counted")) {
            entry.target.setAttribute("data-counted", "1");
            const el = entry.target as HTMLElement;
            const end = parseInt(el.dataset.end || "0", 10);
            const t0 = Date.now();
            const tick = () => {
              const p = Math.min((Date.now() - t0) / 1800, 1);
              const eased = 1 - Math.pow(1 - p, 4);
              el.textContent = Math.round(eased * end).toString();
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    statRefs.current.forEach((el) => {
      if (el) counterObserver.observe(el);
    });

    // 4. Scroll Handler
    function showService(idx: number) {
      [0, 1, 2].forEach((i) => {
        const txt = document.getElementById(`svc-text-${i}`);
        const img = document.getElementById(`svc-img-${i}`);
        const tab = document.getElementById(`svc-tab-${i}`);
        const active = i === idx;
        const txtDir = i > idx ? -32 : 32;
        const imgDir = i > idx ? 24 : -24;
        
        if (txt) {
          txt.style.opacity = active ? "1" : "0";
          txt.style.transform = active ? "translateY(-50%)" : `translate(${txtDir}px,-50%)`;
          txt.style.pointerEvents = active ? "auto" : "none";
        }
        if (img) {
          img.style.opacity = active ? "1" : "0";
          img.style.transform = active ? "translateX(0)" : `translateX(${imgDir}px)`;
        }
        if (tab) {
          tab.style.backgroundColor = active ? "var(--color-vermillion)" : "var(--color-medium-clay)";
          tab.style.width = active ? "28px" : "8px";
        }
      });
    }

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const docH = Math.max(document.body.scrollHeight - window.innerHeight, 1);

        // 1. Scroll progress spine
        if (spineRef.current) {
          spineRef.current.style.transform = `scaleY(${Math.min(scrollY / docH, 1)})`;
        }

        // 2. Nav Frost overlay
        if (navRef.current) {
          const t = Math.min(scrollY / 90, 1);
          navRef.current.style.backgroundColor = `rgba(244, 239, 230, ${t * 0.93})`;
          navRef.current.style.backdropFilter = `blur(${t * 16}px)`;
          navRef.current.style.borderBottomColor = `rgba(28, 23, 20, ${t * 0.08})`;
        }

        // 3. Services sticky section
        const svcWrap = servicesWrapRef.current;
        if (svcWrap && window.innerWidth > 768) {
          const rect = svcWrap.getBoundingClientRect();
          const scrolled = -rect.top;
          const scrollable = svcWrap.offsetHeight - window.innerHeight;
          if (scrollable > 0) {
            const clamped = Math.max(0, Math.min(scrolled, scrollable));
            const idx = Math.min(Math.floor((clamped / scrollable) * 3), 2);
            if (idx !== currentSvcIdx) {
              currentSvcIdx = idx;
              showService(idx);
            }
          }
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    
    // Initial scroll update
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
      revealObserver.disconnect();
      counterObserver.disconnect();
    };
  }, []);

  // Initialize Calendly inline widget
  useEffect(() => {
    if (!calendlyLoaded) return;
    
    const initWidget = () => {
      const container = document.getElementById("calendly-container");
      if (!container) return;
      container.innerHTML = "";
      
      const widget = document.createElement("div");
      widget.className = "calendly-inline-widget";
      widget.style.cssText = "min-width:280px;height:100%;";
      container.appendChild(widget);
      
      const calendly = (window as any).Calendly;
      if (calendly) {
        calendly.initInlineWidget({
          url: calendlyUrl,
          parentElement: widget,
        });
      } else {
        setTimeout(initWidget, 300);
      }
    };

    initWidget();
  }, [calendlyLoaded, calendlyUrl]);

  return (
    <>
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        async
        onLoad={() => setCalendlyLoaded(true)}
      />

      {/* NAV */}
      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 h-[62px] border-b border-transparent transition-all duration-300"
      >
        <div className="max-w-[1200px] mx-auto h-full flex items-center justify-between px-4 sm:px-6 lg:px-14">
          <Logo variant="full" height={26} className="scale-90 sm:scale-100 origin-left" />
          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href="/blog"
              className="font-display font-medium text-xs sm:text-sm text-ink/70 hover:text-ink transition-colors"
            >
              Blog
            </a>
            <a
              href="#section-cta"
              className="inline-flex items-center gap-1.5 sm:gap-2 border border-ink/30 text-ink font-display font-medium text-xs py-1.5 px-3.5 sm:py-2 sm:px-5 rounded-full hover:bg-ink hover:text-bone hover:border-ink transition-all duration-200 shrink-0 whitespace-nowrap shadow-2xs"
            >
              Book a free call
            </a>
          </div>
        </div>
      </nav>

      {/* SCROLL PROGRESS SPINE */}
      <div className="hidden md:block fixed left-6 top-0 bottom-0 w-[2px] bg-ink/10 z-40 pointer-events-none">
        <div
          ref={spineRef}
          className="w-full h-full bg-vermillion origin-top transition-transform duration-75 scale-y-0"
        />
      </div>

      {/* HERO */}
      <section className="min-h-screen bg-bone flex flex-col items-center justify-center px-6 sm:px-14 py-20 text-center relative overflow-hidden">
        <p
          id="hero-tag"
          className="font-display text-[11px] font-semibold tracking-[0.2em] uppercase text-vermillion mb-[22px]"
        >
          AI Automation &amp; Web Infrastructure
        </p>
        <h1
          id="hero-h1"
          className="font-display text-5xl sm:text-7xl md:text-8xl font-bold text-ink tracking-tight mb-[26px] max-w-[800px] leading-[1.03]"
        >
          Intelligent systems.
          <br />
          Built to run.
        </h1>
        <p
          id="hero-sub"
          className="font-sans text-[16px] sm:text-[20px] text-ink/80 max-w-[560px] mb-[44px] leading-relaxed"
        >
          We engineer n8n workflow pipelines, RAG infrastructure, and semantic caching layers — then package them as a complete AI automation platform for growing businesses.
        </p>
        <a
          id="hero-cta"
          href="#section-cta"
          className="inline-flex items-center gap-2 bg-vermillion text-white font-display font-semibold text-sm py-4 px-8 rounded-full shadow-sm hover:opacity-90 transition-all duration-200"
        >
          Book a technical call &rarr;
        </a>
        
        {/* Animated Drawing Logo SVG */}
        <div className="mt-20 w-[72%] max-w-[760px] min-w-[260px]">
          <svg width="100%" viewBox="0 0 900 180" fill="none" className="block overflow-visible">
            <path
              ref={heroLineTopRef}
              d="M0,30 C260,30 380,90 450,90"
              stroke="var(--color-clay)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              ref={heroLineMidRef}
              d="M0,90 H450"
              stroke="var(--color-clay)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              ref={heroLineBotRef}
              d="M0,150 C260,150 380,90 450,90"
              stroke="var(--color-clay)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              ref={heroOutputRef}
              d="M476,90 H900"
              stroke="var(--color-ink)"
              strokeWidth="13"
              strokeLinecap="round"
            />
            <circle
              ref={heroNodeRef}
              cx="450"
              cy="90"
              r="26"
              fill="var(--color-vermillion)"
              className="opacity-0 scale-0"
            />
          </svg>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-50 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="font-display text-[9px] font-medium tracking-[0.18em] uppercase text-ink/60">
            Scroll
          </span>
          <div className="w-[1.5px] h-9 bg-clay origin-top animate-[scrollBob_2s_ease_infinite]" />
        </div>
      </section>

      {/* LEAK (The Problem) */}
      <section className="min-h-screen bg-ink flex flex-col justify-center px-6 sm:px-14 py-28">
        <div className="max-w-[1100px] mx-auto w-full">
          <p
            data-reveal="up"
            className="font-display text-[11px] font-semibold tracking-[0.2em] uppercase text-vermillion mb-7"
          >
            The problem
          </p>
          <h2
            data-reveal="up"
            data-delay="80"
            className="font-display text-4xl sm:text-6xl md:text-7xl font-bold text-bone tracking-tight mb-20 max-w-[820px] leading-[1.06] text-wrap"
          >
            Disconnected systems and slow responses compound every day.
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-medium-clay/40 border border-medium-clay/40">
            <div data-reveal="left" className="bg-ink p-10 flex flex-col justify-between min-h-[220px]">
              <div className="font-display text-[11px] font-semibold tracking-[0.16em] uppercase text-vermillion mb-4">
                Missed call
              </div>
              <div className="font-sans text-[17px] leading-relaxed text-clay">
                They called. No one picked up. They tried the next result on Google.
              </div>
            </div>
            
            <div data-reveal="up" data-delay="120" className="bg-ink p-10 flex flex-col justify-between min-h-[220px]">
              <div className="font-display text-[11px] font-semibold tracking-[0.16em] uppercase text-vermillion mb-4">
                No reply
              </div>
              <div className="font-sans text-[17px] leading-relaxed text-clay">
                They texted at 9 pm. You replied at 9 am. They booked someone else at midnight.
              </div>
            </div>
            
            <div data-reveal="right" data-delay="80" className="bg-ink p-10 flex flex-col justify-between min-h-[220px]">
              <div className="font-display text-[11px] font-semibold tracking-[0.16em] uppercase text-vermillion mb-4">
                No reminder
              </div>
              <div className="font-sans text-[17px] leading-relaxed text-clay">
                They booked but didn&apos;t show. No reminder was sent. Slot wasted.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES (Desktop Sticky scroll) */}
      <section
        id="services-wrap"
        ref={servicesWrapRef}
        className="hidden md:block h-[300vh] bg-bone relative"
      >
        <div className="sticky top-0 h-screen overflow-hidden flex flex-col">
          {/* Header */}
          <div className="px-14 pt-14 flex items-center justify-between flex-none">
            <p className="font-display text-[11px] font-semibold tracking-[0.2em] uppercase text-vermillion">
              What we do
            </p>
            <div className="flex items-center gap-2">
              <div id="svc-tab-0" className="h-[3px] rounded-full bg-vermillion w-7 transition-all duration-300" />
              <div id="svc-tab-1" className="h-[3px] rounded-full bg-medium-clay w-2 transition-all duration-300" />
              <div id="svc-tab-2" className="h-[3px] rounded-full bg-medium-clay w-2 transition-all duration-300" />
            </div>
          </div>

          {/* Core dynamic content wrapper */}
          <div className="flex-1 flex items-center px-14 gap-14 relative">
            <div className="w-[44%] relative h-full flex-none">
              
              {/* Service 1 */}
              <div
                id="svc-text-0"
                className="absolute top-1/2 left-0 w-full -translate-y-1/2 opacity-1 transition-all duration-500"
              >
                <p className="font-display text-[11px] font-semibold tracking-[0.16em] uppercase text-vermillion mb-4">
                  01 — Website
                </p>
                <h3 className="font-display text-4xl sm:text-5xl font-bold text-ink tracking-tight mb-5 leading-[1.07]">
                  A site that works as hard as you do.
                </h3>
                <p className="font-sans text-[17px] leading-relaxed text-ink/80 mb-7 max-w-[440px]">
                  Custom-built in Webflow or Next.js. Fast, mobile-perfect, and designed to convert visitors into calls and bookings — not just look good.
                </p>
                <span className="font-sans text-xs font-semibold text-clay uppercase tracking-wider">
                  Webflow &middot; Next.js &middot; Stripe
                </span>
              </div>

              {/* Service 2 */}
              <div
                id="svc-text-1"
                className="absolute top-1/2 left-0 w-full -translate-y-[calc(50%-28px)] opacity-0 transition-all duration-500 pointer-events-none"
              >
                <p className="font-display text-[11px] font-semibold tracking-[0.16em] uppercase text-vermillion mb-4">
                  02 — Client Dashboard
                </p>
                <h3 className="font-display text-4xl sm:text-5xl font-bold text-ink tracking-tight mb-5 leading-[1.07]">
                  Your automations. Your visibility.
                </h3>
                <p className="font-sans text-[17px] leading-relaxed text-ink/80 mb-7 max-w-[440px]">
                  A real-time control interface showing every AI action your system takes — lead events, bot responses, booking confirmations, and workflow logs — so you stay in control without staying online.
                </p>
                <span className="font-sans text-xs font-semibold text-clay uppercase tracking-wider">
                  Real-time Logs &middot; Rule Engine &middot; Audit Trail
                </span>
              </div>

              {/* Service 3 */}
              <div
                id="svc-text-2"
                className="absolute top-1/2 left-0 w-full -translate-y-[calc(50%-28px)] opacity-0 transition-all duration-500 pointer-events-none"
              >
                <p className="font-display text-[11px] font-semibold tracking-[0.16em] uppercase text-vermillion mb-4">
                  03 — Workflow Automation
                </p>
                <h3 className="font-display text-4xl sm:text-5xl font-bold text-ink tracking-tight mb-5 leading-[1.07]">
                  Capture. Qualify. Convert. Automatically.
                </h3>
                <p className="font-sans text-[17px] leading-relaxed text-ink/80 mb-7 max-w-[440px]">
                  n8n workflow pipelines connected to Twilio SMS, OpenAI language models, and your booking system — qualifying leads in under 30 seconds and confirming appointments without human intervention.
                </p>
                <span className="font-sans text-xs font-semibold text-clay uppercase tracking-wider">
                  Twilio &middot; OpenAI &middot; n8n
                </span>
              </div>
            </div>

            {/* Images Deck */}
            <div className="flex-1 relative h-[72%] rounded-xl overflow-hidden shadow-[0_8px_32px_rgba(28,23,20,0.06)] bg-clay/20">
              <Image
                id="svc-img-0"
                src="/service-website.png"
                alt="Website on laptop"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover opacity-1 transition-all duration-500"
              />
              <Image
                id="svc-img-1"
                src="/service-google-business.png"
                alt="Google Maps dashboard"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover opacity-0 translate-x-6 transition-all duration-500"
              />
              <Image
                id="svc-img-2"
                src="/service-sms-bot.png"
                alt="SMS bot dialog"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover opacity-0 translate-x-6 transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES (Mobile Stacked version) */}
      <div className="block md:hidden bg-bone px-6 py-20 flex flex-col gap-10">
        <p className="font-display text-[11px] font-semibold tracking-[0.2em] uppercase text-vermillion mb-4">
          What we do
        </p>
        
        {/* Item 1 */}
        <div data-reveal="up" className="bg-white rounded-xl overflow-hidden shadow-sm border border-clay/10">
          <div className="relative w-full h-[200px]">
            <Image src="/service-website.png" alt="Website UI" fill className="object-cover" />
          </div>
          <div className="p-8">
            <p className="font-display text-[10px] font-bold tracking-wider text-vermillion uppercase mb-2">01 — Website</p>
            <h3 className="font-display text-2xl font-bold text-ink mb-3">Works as hard as you do.</h3>
            <p className="font-sans text-sm text-ink/80 leading-relaxed">
              Custom-built in Webflow or Next.js. Fast, mobile-perfect, and converts visitors into bookings.
            </p>
          </div>
        </div>

        {/* Item 2 */}
        <div data-reveal="up" data-delay="100" className="bg-white rounded-xl overflow-hidden shadow-sm border border-clay/10">
          <div className="relative w-full h-[200px]">
            <Image src="/service-google-business.png" alt="Client dashboard interface" fill className="object-cover" />
          </div>
          <div className="p-8">
            <p className="font-display text-[10px] font-bold tracking-wider text-vermillion uppercase mb-2">02 — Client Dashboard</p>
            <h3 className="font-display text-2xl font-bold text-ink mb-3">Your automations. Your visibility.</h3>
            <p className="font-sans text-sm text-ink/80 leading-relaxed">
              A real-time control interface showing every AI action — lead events, bot replies, booking logs — so you stay in control without staying online.
            </p>
          </div>
        </div>

        {/* Item 3 */}
        <div data-reveal="up" data-delay="200" className="bg-white rounded-xl overflow-hidden shadow-sm border border-clay/10">
          <div className="relative w-full h-[200px]">
            <Image src="/service-sms-bot.png" alt="SMS Automation UI" fill className="object-cover" />
          </div>
          <div className="p-8">
            <p className="font-display text-[10px] font-bold tracking-wider text-vermillion uppercase mb-2">03 — Workflow Automation</p>
            <h3 className="font-display text-2xl font-bold text-ink mb-3">Capture. Qualify. Convert. Automatically.</h3>
            <p className="font-sans text-sm text-ink/80 leading-relaxed">
              n8n pipelines connected to Twilio and OpenAI — qualifying leads in under 30 seconds and confirming bookings without human intervention.
            </p>
          </div>
        </div>
      </div>

      {/* ARCHITECTURE — Technical Pillars */}
      <section className="bg-bone px-6 sm:px-14 py-28 border-t border-clay/20">
        <div className="max-w-[1100px] mx-auto">
          <p data-reveal="up" className="font-display text-[11px] font-semibold tracking-[0.2em] uppercase text-vermillion mb-5">
            Core Architecture
          </p>
          <h2 data-reveal="up" data-delay="80" className="font-display text-4xl sm:text-6xl font-bold text-ink tracking-tight mb-6 max-w-[680px] leading-[1.06]">
            Enterprise infrastructure.<br />SMB-priced delivery.
          </h2>
          <p data-reveal="up" data-delay="160" className="font-sans text-[17px] text-ink/75 max-w-[560px] mb-20 leading-relaxed">
            We build the same technical stack deployed in enterprise AI systems — then package it as a complete managed platform for growing businesses.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-clay/30 border border-clay/30">
            <div data-reveal="up" className="bg-bone p-10 flex flex-col gap-4">
              <div className="font-display text-[10px] font-bold tracking-[0.18em] uppercase text-vermillion">01 — Automation</div>
              <h3 className="font-display font-bold text-xl text-ink">n8n Workflow Architecture</h3>
              <p className="font-sans text-sm text-ink/70 leading-relaxed">Multi-step orchestration pipelines connecting CRMs, communication channels, calendars, and payment systems — triggering on every customer event with no manual intervention.</p>
              <span className="font-mono text-[10px] text-clay/80 uppercase tracking-widest mt-auto">n8n &middot; Webhooks &middot; Event Triggers</span>
            </div>

            <div data-reveal="up" data-delay="80" className="bg-bone p-10 flex flex-col gap-4">
              <div className="font-display text-[10px] font-bold tracking-[0.18em] uppercase text-vermillion">02 — Integration</div>
              <h3 className="font-display font-bold text-xl text-ink">Custom API &amp; Middleware</h3>
              <p className="font-sans text-sm text-ink/70 leading-relaxed">Middleware layers that bridge incompatible systems — translating data schemas, handling OAuth flows, and routing requests across REST and GraphQL enterprise API pipelines.</p>
              <span className="font-mono text-[10px] text-clay/80 uppercase tracking-widest mt-auto">REST &middot; GraphQL &middot; OAuth 2.0</span>
            </div>

            <div data-reveal="up" data-delay="160" className="bg-bone p-10 flex flex-col gap-4">
              <div className="font-display text-[10px] font-bold tracking-[0.18em] uppercase text-vermillion">03 — AI Grounding</div>
              <h3 className="font-display font-bold text-xl text-ink">RAG Infrastructure</h3>
              <p className="font-sans text-sm text-ink/70 leading-relaxed">Retrieval-Augmented Generation pipelines that anchor every AI response to your proprietary data — indexing internal documents so outputs are accurate, cited, and never hallucinated.</p>
              <span className="font-mono text-[10px] text-clay/80 uppercase tracking-widest mt-auto">Vector DB &middot; Embeddings &middot; Pinecone</span>
            </div>

            <div data-reveal="up" data-delay="80" className="bg-bone p-10 flex flex-col gap-4">
              <div className="font-display text-[10px] font-bold tracking-[0.18em] uppercase text-vermillion">04 — Cost Control</div>
              <h3 className="font-display font-bold text-xl text-ink">Semantic Caching Layer</h3>
              <p className="font-sans text-sm text-ink/70 leading-relaxed">A semantic similarity layer that intercepts near-duplicate queries before they reach your LLM — cutting token spend and response latency without sacrificing answer quality.</p>
              <span className="font-mono text-[10px] text-clay/80 uppercase tracking-widest mt-auto">Redis &middot; Cosine Similarity &middot; LLM Cost Reduction</span>
            </div>

            <div data-reveal="up" data-delay="160" className="bg-bone p-10 flex flex-col gap-4">
              <div className="font-display text-[10px] font-bold tracking-[0.18em] uppercase text-vermillion">05 — Web Platform</div>
              <h3 className="font-display font-bold text-xl text-ink">Full-Stack Web Development</h3>
              <p className="font-sans text-sm text-ink/70 leading-relaxed">Production-grade Next.js applications — booking portals, client dashboards, and AI-integrated interfaces — built for scale and deployed with CI/CD pipelines from day one.</p>
              <span className="font-mono text-[10px] text-clay/80 uppercase tracking-widest mt-auto">Next.js &middot; TypeScript &middot; PostgreSQL</span>
            </div>

            <div data-reveal="up" data-delay="240" className="bg-bone p-10 flex flex-col gap-4 border-l-2 border-vermillion/30">
              <div className="font-display text-[10px] font-bold tracking-[0.18em] uppercase text-vermillion">06 — Control Layer</div>
              <h3 className="font-display font-bold text-xl text-ink">Client Intelligence Dashboard</h3>
              <p className="font-sans text-sm text-ink/70 leading-relaxed">A real-time interface where clients monitor every AI action, review workflow logs, approve edge cases, and adjust automation rules — full visibility, zero technical overhead.</p>
              <span className="font-mono text-[10px] text-clay/80 uppercase tracking-widest mt-auto">Real-time &middot; Audit Logs &middot; Rule Engine</span>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-bone/80 px-6 sm:px-14 py-28 border-t border-clay/20">
        <div className="max-w-[1100px] mx-auto">
          <p
            data-reveal="up"
            className="font-display text-[11px] font-semibold tracking-[0.2em] uppercase text-vermillion mb-5"
          >
            How it works
          </p>
          <h2
            data-reveal="up"
            data-delay="80"
            className="font-display text-4xl sm:text-6xl font-bold text-ink tracking-tight mb-16 max-w-[620px] leading-[1.06] text-wrap"
          >
            One setup.
            <br />
            Runs forever.
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
            {/* Left Image */}
            <div data-reveal="left" className="relative w-full aspect-[4/3] rounded-xl overflow-hidden shadow-md">
              <Image src="/how-it-works-canvas.png" alt="Automation Canvas UI" fill className="object-cover" />
            </div>

            {/* Right Steps */}
            <div className="flex flex-col gap-8">
              {/* Step 1 */}
              <div data-reveal="right" className="flex gap-5 items-start">
                <div className="w-[38px] h-[38px] rounded-full bg-vermillion flex items-center justify-center flex-none">
                  <span className="font-display font-bold text-sm text-white">1</span>
                </div>
                <div>
                  <h4 className="font-display font-bold text-base text-ink mb-1">New lead arrives</h4>
                  <p className="font-sans text-sm text-ink/80 leading-relaxed">Via website, SMS, or Google Maps — triggers the workflow instantly.</p>
                </div>
              </div>

              {/* Step 2 */}
              <div data-reveal="right" data-delay="80" className="flex gap-5 items-start">
                <div className="w-[38px] h-[38px] rounded-full bg-ink flex items-center justify-center flex-none">
                  <span className="font-display font-bold text-sm text-bone">2</span>
                </div>
                <div>
                  <h4 className="font-display font-bold text-base text-ink mb-1">Bot replies in under 30 seconds</h4>
                  <p className="font-sans text-sm text-ink/80 leading-relaxed">Answers customer queries, captures booking details, and offers calendar slots.</p>
                </div>
              </div>

              {/* Step 3 */}
              <div data-reveal="right" data-delay="160" className="flex gap-5 items-start">
                <div className="w-[38px] h-[38px] rounded-full bg-ink flex items-center justify-center flex-none">
                  <span className="font-display font-bold text-sm text-bone">3</span>
                </div>
                <div>
                  <h4 className="font-display font-bold text-base text-ink mb-1">Booking confirmed automatically</h4>
                  <p className="font-sans text-sm text-ink/80 leading-relaxed">Syncs directly with your calendar and process Stripe deposits with no manual checks.</p>
                </div>
              </div>

              {/* Step 4 */}
              <div data-reveal="right" data-delay="240" className="flex gap-5 items-start">
                <div className="w-[38px] h-[38px] rounded-full bg-ink flex items-center justify-center flex-none">
                  <span className="font-display font-bold text-sm text-bone">4</span>
                </div>
                <div>
                  <h4 className="font-display font-bold text-base text-ink mb-1">Reminder sent — show-ups climb</h4>
                  <p className="font-sans text-sm text-ink/80 leading-relaxed">Automated SMS notifications keep clients on time and stop lost slots.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE CAROUSEL SECTION */}
      <section id="tools" className="py-28 bg-ink relative overflow-hidden border-t border-b border-bone/10">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-14">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.25em] text-vermillion mb-3">
                THE TOOLBOX
              </div>
              <h2 className="font-display font-bold text-4xl sm:text-5xl text-bone tracking-tight">
                Engineered for scale & reliability.
              </h2>
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center gap-4">
              <span className="font-mono text-sm text-bone/60 tracking-widest mr-2">
                {String(activeTechIdx + 1).padStart(2, "0")} / {String(TECH_STACK.length).padStart(2, "0")}
              </span>
              <button
                onClick={() => setActiveTechIdx((prev) => (prev - 1 + TECH_STACK.length) % TECH_STACK.length)}
                aria-label="Previous tool"
                className="w-12 h-12 rounded-full border border-bone/20 flex items-center justify-center text-bone hover:bg-bone hover:text-ink transition-colors"
              >
                ←
              </button>
              <button
                onClick={() => setActiveTechIdx((prev) => (prev + 1) % TECH_STACK.length)}
                aria-label="Next tool"
                className="w-12 h-12 rounded-full border border-bone/20 flex items-center justify-center text-bone hover:bg-bone hover:text-ink transition-colors"
              >
                →
              </button>
            </div>
          </div>

          {/* Carousel Active Viewport */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-bone/5 border border-bone/10 rounded-2xl p-8 sm:p-12 mb-12 relative overflow-hidden backdrop-blur-sm min-h-[360px]">
            {/* Ambient Glow */}
            <div className="absolute -left-20 -top-20 w-80 h-80 bg-vermillion/10 rounded-full blur-3xl pointer-events-none" />

            {/* Left: Logo Showcase Card */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center p-8 bg-bone/5 border border-bone/10 rounded-xl relative group">
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-bone/10 border border-bone/10 font-mono text-xs text-bone/80">
                {TECH_STACK[activeTechIdx].category}
              </div>
              <div className="w-32 h-32 my-6 relative flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                <Image
                  src={TECH_STACK[activeTechIdx].src}
                  alt={TECH_STACK[activeTechIdx].name}
                  width={112}
                  height={112}
                  className="object-contain max-h-[112px] max-w-[112px]"
                />
              </div>
              <div className="font-display font-bold text-xl text-bone mt-2">
                {TECH_STACK[activeTechIdx].name}
              </div>
            </div>

            {/* Right: Text Information */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="inline-block w-fit px-3 py-1 rounded bg-vermillion/20 text-vermillion font-mono text-xs font-semibold mb-4">
                INTEGRATION PROTOCOL
              </div>
              <h3 className="font-display font-bold text-3xl sm:text-4xl text-bone tracking-tight mb-4 leading-tight">
                {TECH_STACK[activeTechIdx].title}
              </h3>
              <p className="font-sans text-base sm:text-lg text-bone/75 leading-relaxed">
                {TECH_STACK[activeTechIdx].description}
              </p>
            </div>
          </div>

          {/* Bottom Interactive Navigation Ribbon */}
          <div className="flex flex-wrap gap-2.5 justify-center sm:justify-start">
            {TECH_STACK.map((tool, idx) => {
              const isActive = idx === activeTechIdx;
              return (
                <button
                  key={tool.name}
                  onClick={() => setActiveTechIdx(idx)}
                  className={`px-4 py-2 rounded-full font-mono text-xs tracking-wider transition-all duration-300 ${
                    isActive
                      ? "bg-vermillion text-bone shadow-lg shadow-vermillion/30 scale-105 font-bold"
                      : "bg-bone/5 text-bone/60 hover:bg-bone/15 hover:text-bone border border-bone/10"
                  }`}
                >
                  {tool.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* RESULTS / METRICS */}
      <section className="bg-bone px-6 sm:px-14 py-32 border-b border-clay/20">
        <div className="max-w-[1100px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-clay/30 border border-clay/30">
            <div data-reveal="left" className="bg-bone p-16 text-center">
              <div className="flex items-baseline justify-center gap-1 mb-[18px]">
                <span
                  ref={(el) => { statRefs.current[0] = el; }}
                  data-end="3"
                  className="counter font-display font-bold text-7xl sm:text-8xl text-ink tracking-tighter"
                >
                  3
                </span>
                <span className="font-display font-bold text-4xl text-vermillion">&times;</span>
              </div>
              <p className="font-sans font-medium text-sm text-ink/75 leading-relaxed">
                more leads captured
                <br />
                vs. before MiracleFlow
              </p>
            </div>

            <div data-reveal="up" data-delay="100" className="bg-bone p-16 text-center">
              <div className="flex items-baseline justify-center gap-1 mb-[18px]">
                <span
                  ref={(el) => { statRefs.current[1] = el; }}
                  data-end="85"
                  className="counter font-display font-bold text-7xl sm:text-8xl text-ink tracking-tighter"
                >
                  85
                </span>
                <span className="font-display font-bold text-4xl text-vermillion">%</span>
              </div>
              <p className="font-sans font-medium text-sm text-ink/75 leading-relaxed">
                faster first response
                <br />
                average lead reply time
              </p>
            </div>

            <div data-reveal="right" data-delay="100" className="bg-bone p-16 text-center">
              <div className="flex items-baseline justify-center gap-2 mb-[18px]">
                <span
                  ref={(el) => { statRefs.current[2] = el; }}
                  data-end="14"
                  className="counter font-display font-bold text-7xl sm:text-8xl text-ink tracking-tighter"
                >
                  14
                </span>
                <span className="font-display font-bold text-xl text-vermillion tracking-wide">days</span>
              </div>
              <p className="font-sans font-medium text-sm text-ink/75 leading-relaxed">
                average time to go live
                <br />
                from zero to automated
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA + CALENDLY */}
      <section id="section-cta" className="bg-ink px-6 sm:px-14 py-28">
        <div className="max-w-[1100px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-start">
            <div>
              <div data-reveal="up" className="mb-9">
                <svg width="64" height="40" viewBox="0 0 128 80" fill="none">
                  <path d="M8 16 C 42 16 48 40 70 40" stroke="var(--color-medium-clay)" strokeWidth="7" strokeLinecap="round" />
                  <path d="M8 40 H 70" stroke="var(--color-medium-clay)" strokeWidth="7" strokeLinecap="round" />
                  <path d="M8 64 C 42 64 48 40 70 40" stroke="var(--color-medium-clay)" strokeWidth="7" strokeLinecap="round" />
                  <path d="M84 40 H 122" stroke="var(--color-bone)" strokeWidth="14" strokeLinecap="round" />
                  <circle cx="76" cy="40" r="12" fill="var(--color-vermillion)" />
                </svg>
              </div>
              <h2
                data-reveal="left"
                className="font-display font-bold text-5xl sm:text-7xl text-bone tracking-tight mb-6 leading-[1.02]"
              >
                Ready
                <br />
                to flow?
              </h2>
              <p data-reveal="left" data-delay="80" className="font-sans text-[18px] text-clay/70 mb-7 leading-relaxed">
                Book a free 30-minute architecture call. We&apos;ll map your current stack, identify automation gaps, and scope a deployment plan — first workflow live within 14 days.
              </p>
              <p data-reveal="left" data-delay="140" className="font-sans text-[13px] text-clay/40">
                No commitment &middot; Technical proposal within 48 hours
              </p>
            </div>
            
            <div data-reveal="right" className="rounded-xl overflow-hidden min-h-[600px] bg-dark-ink border border-clay/10 shadow-lg">
              <div id="calendly-container" className="min-w-[280px] h-[630px] rounded-xl overflow-hidden" />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-ink border-t border-clay/10 px-6 sm:px-14 py-8 flex flex-col sm:flex-row items-center justify-between text-xs text-clay/30">
        <div className="flex items-center gap-3">
          <svg width="30" height="19" viewBox="0 0 128 80" fill="none">
            <path d="M8 16 C 42 16 48 40 70 40" stroke="var(--color-medium-clay)" strokeWidth="8" strokeLinecap="round" />
            <path d="M8 40 H 70" stroke="var(--color-medium-clay)" strokeWidth="8" strokeLinecap="round" />
            <path d="M8 64 C 42 64 48 40 70 40" stroke="var(--color-medium-clay)" strokeWidth="8" strokeLinecap="round" />
            <path d="M84 40 H 122" stroke="var(--color-bone)" strokeWidth="15" strokeLinecap="round" />
            <circle cx="76" cy="40" r="13" fill="var(--color-vermillion)" />
          </svg>
          <span className="font-display font-medium uppercase tracking-wider text-[13px]">
            Miracleflow
          </span>
        </div>
        <div className="my-4 text-clay/75 sm:my-0"><PolicyLinks /></div>
        <span>
          &copy; {new Date().getFullYear()} MiracleFlow. All rights reserved.
        </span>
      </footer>
    </>
  );
}

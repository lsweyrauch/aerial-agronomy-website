"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * Aerial Agronomy — Public Landing Page (Refined v2)
 * ------------------------------------------------------------
 * Drop-in for Next.js (App Router: app/page.tsx, Pages Router: pages/index.tsx)
 * Assets:
 *   /public/media/sunrise-cotton.mp4
 *   /public/media/sunrise-cotton.webm (optional)
 *   /public/media/sunrise-cotton-poster.jpg
 *
 * TailwindCSS + Framer Motion
 */

export default function Landing() {
  return (
    <main className="min-h-screen bg-gray-950 text-white">
      <Navbar />
      <Hero />
      <ValueProps />
      <HowItWorks />
      <MetricsPreview />
      <CTA />
      <Footer />
    </main>
  );
}

function Navbar() {
  return (
    <div className="sticky top-0 z-50 backdrop-blur bg-gray-950/50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo />
          <span className="text-lg font-semibold tracking-tight">Aerial Agronomy</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <a href="#features" className="hover:text-emerald-300/90 transition-colors">Features</a>
          <a href="#how" className="hover:text-emerald-300/90 transition-colors">How it works</a>
          <a href="#metrics" className="hover:text-emerald-300/90 transition-colors">Metrics</a>
          <a href="#contact" className="hover:text-emerald-300/90 transition-colors">Contact</a>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="/portal"
            className="hidden sm:inline-block text-sm px-3 py-2 rounded-xl border border-white/15 hover:border-white/25 transition-colors"
          >
            Portal Login
          </a>
          <a
            href="#contact"
            className="text-sm px-4 py-2 rounded-xl bg-emerald-400/90 text-gray-950 font-semibold hover:bg-emerald-300 transition-colors"
          >
            Schedule a Demo
          </a>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [canPlay, setCanPlay] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onCanPlay = () => setCanPlay(true);
    v.addEventListener("canplay", onCanPlay);
    return () => v.removeEventListener("canplay", onCanPlay);
  }, []);

  return (
    <section className="relative h-[86vh] w-full overflow-hidden">
      {/* Video background */}
      <div className="absolute inset-0 z-10">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          >
        <source src="/media/sunrise-cotton.mp4" type="video/mp4" />
        </video>

        {/* Gradient overlays for contrast and dawn atmosphere */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-black/30 to-gray-950/85" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-gray-950/80 to-transparent" />
      </div>

      {/* Your text/content wrapper */}
      <div className="relative z-20">
        {/* ...heading, paragraph, buttons... */}
      </div>

      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs tracking-wide">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            West Texas–built precision ag
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
            See your fields wake up.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-xl">
            Multispectral drone surveys, AI‑driven crop analytics, and an intuitive portal—
            so you can spot stress early, act precisely, and boost yield across the season.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="px-5 py-3 rounded-2xl bg-emerald-400 text-gray-950 font-semibold hover:bg-emerald-300 transition-colors"
            >
              Get a seasonal quote
            </a>
            <a
              href="#features"
              className="px-5 py-3 rounded-2xl border border-white/25 hover:border-white/40 transition-colors"
            >
              Explore features
            </a>
          </div>

          <div className="mt-6 text-xs text-white/70">
            {canPlay ? "Autoplaying muted video • Sunrise over cotton" : "Optimizing video…"}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex flex-col items-center text-white/80 text-xs"
        >
          <span>Scroll</span>
          <span className="mt-1 inline-block h-6 w-[1px] bg-white/50" />
        </motion.div>
      </div>
    </section>
  );
}

function ValueProps() {
  const items = [
    {
      title: "Seasonal service model",
      body: "Flat, predictable pricing that covers regular flights, reports, and recommendations from planting to harvest.",
    },
    {
      title: "Multispectral + RGB",
      body: "NDVI/NDRE and visible imagery to highlight stress, vigor, and canopy development over time.",
    },
    {
      title: "Actionable insights",
      body: "AI suggests where, when, and how much to irrigate or apply inputs to reduce waste and increase ROI.",
    },
    {
      title: "Farmer‑first portal",
      body: "Clean, mobile‑friendly dashboard for maps, trends, and field‑level metrics. Export and share with your team.",
    },
  ];

  return (
    <section id="features" className="bg-gray-950 py-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center md:text-left"
        >
          Built for busy growers
        </motion.h2>
        <p className="mt-2 text-white/70 text-center md:text-left">Everything you need to make data‑driven decisions for your fields.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="group rounded-2xl p-5 border border-white/10 bg-white/5 shadow-sm hover:shadow-lg hover:bg-white/[0.07] hover:border-white/20 transition-all"
            >
              <h3 className="font-semibold mb-2">{it.title}</h3>
              <p className="text-sm text-white/80">{it.body}</p>
              <div className="mt-3 h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-emerald-400 to-yellow-300 transition-all" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      num: 1,
      title: "Field onboarding",
      body: "We set up your fields in the portal, baseline scan, and customize your seasonal flight plan.",
    },
    {
      num: 2,
      title: "Regular flights",
      body: "Scheduled surveys capture consistent, high‑quality imagery that feeds your analytics dashboard.",
    },
    {
      num: 3,
      title: "Insights & actions",
      body: "We flag stress hot‑spots early with NDVI/NDRE and recommend precise interventions.",
    },
    {
      num: 4,
      title: "Results you can bank",
      body: "Track trends, compare blocks, and export maps to share with agronomists or applicators.",
    },
  ];

  return (
    <section id="how" className="py-20 bg-gradient-to-b from-gray-975 to-gray-950 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center md:text-left"
        >
          How it works
        </motion.h2>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.li
              key={s.num}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative rounded-2xl p-6 border border-white/10 bg-white/5"
            >
              <div className="h-9 w-9 rounded-xl bg-emerald-400/90 text-gray-950 font-bold grid place-items-center mb-3">
                {s.num}
              </div>
              <h3 className="font-semibold mb-1">{s.title}</h3>
              <p className="text-sm text-white/80">{s.body}</p>
              {/* connector line to next card on large screens */}
              {i !== steps.length - 1 && (
                <span className="hidden lg:block absolute top-11 right-[-12px] w-6 h-[2px] bg-white/15" />
              )}
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function MetricsPreview() {
  return (
    <section id="metrics" className="py-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center md:text-left"
        >
          What you’ll see in the portal
        </motion.h2>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <PreviewCard title="NDVI/NDRE maps" desc="Colorized vegetation indices highlight crop vigor and stress across your fields.">
            <div className="h-36 overflow-hidden rounded-xl border border-white/10">
              <div className="h-full w-full bg-gradient-to-r from-emerald-600 to-yellow-500 scale-100 group-hover:scale-105 transition-transform" />
            </div>
          </PreviewCard>
          <PreviewCard title="Trend lines" desc="Vigor, canopy, and growth metrics over time with season comparisons.">
            <div className="h-36 overflow-hidden rounded-xl border border-white/10">
              <div className="h-full w-full bg-white/10 group-hover:scale-105 transition-transform" />
            </div>
          </PreviewCard>
          <PreviewCard title="Action suggestions" desc="AI‑assisted recommendations for irrigation and inputs, with exportable task lists.">
            <div className="h-36 overflow-hidden rounded-xl border border-white/10">
              <div className="h-full w-full bg-white/10 group-hover:scale-105 transition-transform" />
            </div>
          </PreviewCard>
        </div>
      </div>
    </section>
  );
}

function PreviewCard({ title, desc, children }: { title: string; desc: string; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group rounded-2xl border border-white/10 bg-white/5 p-5 hover:bg-white/[0.07] hover:border-white/20 transition-colors"
    >
      <div className="mb-4">{children}</div>
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-white/80">{desc}</p>
    </motion.div>
  );
}

function CTA() {
  return (
    <section
      id="contact"
      className="py-20 border-t border-white/10 bg-[radial-gradient(80%_50%_at_50%_0%,_rgba(16,185,129,0.18),_transparent_60%)]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold"
        >
          Ready to see your fields at sunrise?
        </motion.h2>
        <p className="mt-3 text-white/80">
          Tell us your crop, acres, and timing. We’ll build a seasonal flight plan and quote that fits your operation.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <a
            href="mailto:hello@aerialagronomy.com?subject=Seasonal%20quote%20request"
            className="px-6 py-3 rounded-2xl bg-emerald-400 text-gray-950 font-semibold hover:bg-emerald-300 transition-colors"
          >
            Request a quote
          </a>
          <a
            href="tel:+18065551234"
            className="px-6 py-3 rounded-2xl border border-white/25 hover:border-white/40 transition-colors"
          >
            Schedule a call
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-10 border-t border-white/10 text-sm text-white/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <Logo />
            <span className="font-semibold text-white">Aerial Agronomy</span>
          </div>
          <p className="mt-2 max-w-sm">
            Precision drone surveys and actionable insights for growers across the South Plains.
          </p>
        </div>
        <div>
          <p className="font-semibold text-white mb-2">Links</p>
          <ul className="space-y-1">
            <li><a href="/portal" className="hover:text-white">Portal login</a></li>
            <li><a href="#features" className="hover:text-white">Features</a></li>
            <li><a href="#how" className="hover:text-white">How it works</a></li>
            <li><a href="#metrics" className="hover:text-white">Metrics</a></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white mb-2">Contact</p>
          <ul className="space-y-1">
            <li><a href="mailto:hello@aerialagronomy.com" className="hover:text-white">hello@aerialagronomy.com</a></li>
            <li><a href="tel:+18065551234" className="hover:text-white">(806) 555‑1234</a></li>
            <li>Lubbock, Texas</li>
          </ul>
        </div>
      </div>
      <div className="mt-8 text-center text-xs text-white/50">© {new Date().getFullYear()} Aerial Agronomy. All rights reserved.</div>
    </footer>
  );
}

function Logo() {
  return (
    <svg width="28" height="28" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="60" height="60" rx="12" stroke="currentColor" opacity="0.25" />
      <path d="M10 42c10-4 22-4 32 0" stroke="#34D399" strokeWidth="2" strokeLinecap="round" />
      <path d="M14 34c8-3 18-3 26 0" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" />
      <circle cx="50" cy="18" r="4" fill="#34D399" />
    </svg>
  );

}


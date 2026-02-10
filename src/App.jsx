import React, { useEffect, useState } from "react";

const MemeCard = ({ emoji, text }) => (
  <div className="glass-surface card-hover flex flex-col gap-3 rounded-2xl px-5 py-4 sm:px-6 sm:py-5">
    <div className="text-2xl sm:text-3xl">{emoji}</div>
    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{text}</p>
  </div>
);

const ServiceCard = ({ tag, icon, title, description }) => (
  <div className="glass-surface card-hover flex flex-col gap-3 rounded-2xl p-5 sm:p-6">
    <div className="flex items-center justify-between gap-3">
      <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold tracking-[0.16em] text-primary">
        {tag}
      </span>
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/70 border border-slate-500/40 text-slate-200 text-xs uppercase tracking-wide">
        {icon}
      </div>
    </div>
    <h3 className="text-base sm:text-lg font-semibold text-slate-50">{title}</h3>
    <p className="text-sm text-slate-300 leading-relaxed">{description}</p>
  </div>
);

const DiscountCard = ({ label, value, description, ctaNote }) => (
  <div className="glass-surface card-hover flex flex-col gap-3 rounded-2xl p-5 sm:p-6 md:p-7">
    <div className="flex items-center justify-between gap-3">
      <span className="text-xs font-semibold tracking-[0.16em] text-highlightOrange">
        {label}
      </span>
      <span className="rounded-full border border-highlightOrange/40 bg-highlightOrange/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-highlightOrange">
        OFFER
      </span>
    </div>
    <div className="text-2xl sm:text-3xl font-extrabold text-slate-50">{value}</div>
    <p className="text-sm text-slate-300 leading-relaxed">{description}</p>
    {ctaNote && (
      <p className="text-[11px] font-semibold tracking-[0.22em] text-slate-400 uppercase">
        {ctaNote}
      </p>
    )}
  </div>
);

const HERO_TAGLINES = [
  "Projects done right, stress left behind. ✨",
  "We handle the pressure, you take the credit. 🏆",
  "Skip the stress. Submit with confidence. ✅",
  "Your academic partner for stress-free submissions. 🤝",
];

function App() {
  const [taglineIndex, setTaglineIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % HERO_TAGLINES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -top-32 -left-24 h-72 w-72 rounded-full bg-indigo-500/40 blur-3xl" />
        <div className="absolute -bottom-40 -right-28 h-80 w-80 rounded-full bg-purple-500/35 blur-3xl" />
      </div>

      <main className="relative mx-auto flex min-h-screen max-w-5xl flex-col px-4 pb-10 pt-10 sm:px-6 sm:pb-12 sm:pt-14 md:px-8 md:pb-16 md:pt-16 lg:pt-20">
        {/* Hero Section */}
        <section className="mx-auto flex w-full max-w-3xl flex-col items-center text-center gap-6 sm:gap-7 md:gap-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/70 bg-orange-500/10 px-4 py-1.5">
            <div className="flex h-6 w-6 items-center justify-center rounded-full border border-orange-500/60 bg-slate-900/80 text-[13px] text-orange-400 animate-pulse">
              !
            </div>
            <span className="text-[11px] font-semibold tracking-[0.22em] text-orange-400">
              Exclusive for Students Only
            </span>
          </div>

          {/* Heading */}
          <div className="space-y-4 sm:space-y-5">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[0.9] uppercase">
              <span className="block text-slate-100">BYPASS THE</span>
              <span className="block text-slate-100">
                <span className="relative inline-block">
                  <span className="absolute inset-[-10px] rounded-full bg-indigo-500/30 blur-2xl" />
                  <span className="relative bg-gradient-to-r from-indigo-400 via-indigo-500 to-indigo-300 bg-clip-text text-transparent italic">
                    STRESS.
                  </span>
                </span>
              </span>
            </h1>

            {/* Rotating taglines */}
            <div className="mx-auto flex max-w-xl items-center justify-center gap-2 rounded-full border border-indigo-500/40 bg-slate-900/70 px-3 py-1.5 text-xs sm:text-sm text-slate-200">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-500/20 text-[13px] text-indigo-300 animate-bounce">
                ✨
              </span>
              <span className="text-left transition-opacity duration-500 ease-out">
                {HERO_TAGLINES[taglineIndex]}
              </span>
            </div>
          </div>
        </section>

        {/* Meme Cards */}
        <section className="mt-8 sm:mt-10 md:mt-12">
          <div className="grid gap-4 sm:grid-cols-3 sm:gap-4">
            <MemeCard emoji="💀" text="POV: It's 2 AM and the IEEE formatting is breaking your brain." />
            <MemeCard emoji="🤡" text="POV: Group project deadline is tonight and your team hasn't seen the chat since 2024." />
            <MemeCard emoji="🫠" text="POV: Overleaf has been 'Compiling' for 10 minutes just to show you a missing bracket." />
          </div>
        </section>

        {/* Services */}
        <section className="mt-10 sm:mt-12 md:mt-14 space-y-5 sm:space-y-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/20 text-xs text-primary">
                ⚡
              </div>
              <span className="text-[11px] font-semibold tracking-[0.22em] text-slate-400">
                Technical Support
              </span>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <ServiceCard
              tag="ACADEMIC"
              icon="file-text"
              title="IEEE Research Papers"
              description="Plagiarism-free, properly formatted, and technically sound research."
            />
            <ServiceCard
              tag="DEVELOPMENT"
              icon="code"
              title="Software Projects"
              description="Full-stack apps, Python scripts, or custom B-Tech final year projects."
            />
            <ServiceCard
              tag="PRO"
              icon="terminal"
              title="LaTeX & Overleaf"
              description="Professional typesetting for reports and complex documentation."
            />
            <ServiceCard
              tag="ESSENTIALS"
              icon="presentation"
              title="PPT & Word Docs"
              description="Aesthetic presentations and structured documentation that wins marks."
            />
          </div>
        </section>

        {/* Discounts */}
        <section className="mt-10 sm:mt-12 md:mt-14 space-y-5 sm:space-y-6">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-highlightOrange/15 text-xs text-highlightOrange">
              %
            </div>
            <span className="text-[11px] font-semibold tracking-[0.22em] text-slate-400">
              STUDENT DISCOUNTS
            </span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <DiscountCard
              label="Veltech Exclusive"
              value="15% OFF"
              description="Special discount for Veltech students. Flash your ID!"
            />
            <DiscountCard
              label="Referral Bonus"
              value="20% OFF"
              description="Refer a friend and get 20% off your next work."
              ctaNote="SPREAD THE WORD"
            />
          </div>
        </section>

        {/* CTA */}
        <section className="mt-10 sm:mt-12 md:mt-14">
          <div className="relative overflow-hidden rounded-3xl border border-primary/40 bg-primary/15 px-5 py-6 sm:px-7 sm:py-8 md:px-9 md:py-9 shadow-glow-primary">
            <div className="pointer-events-none absolute -right-16 top-[-40px] h-48 w-48 rounded-full bg-primary/40 blur-3xl" />
            <div className="relative space-y-5 sm:space-y-6">
              <div className="space-y-2 sm:space-y-3 max-w-xl">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-50">
                  SECURE THE A+ WITHOUT THE BURN
                </h2>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  Let us handle the heavy lifting while you chill.
                </p>
                <div className="mt-1 inline-flex items-baseline gap-2 rounded-full bg-slate-900/40 px-3 py-1 text-xs sm:text-sm text-slate-200">
                  <span className="text-slate-400">Prices start from</span>
                  <span className="text-base font-semibold text-emerald-300">₹499/-</span>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <a
                  href="tel:9491522058"
                  className="pill-button bg-slate-50 text-slate-900 shadow-sm hover:bg-slate-200"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-900/5 text-xs animate-pulse">
                    ☎
                  </span>
                  <span className="text-sm font-semibold tracking-wide">9491522058</span>
                </a>

                <a
                  href="https://wa.me/919491522058?text=I%20want%20to%20skip%20my%20stress"
                  target="_blank"
                  rel="noreferrer"
                  className="pill-button bg-[#25D366] text-slate-950 hover:bg-[#1ebe5c]"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-900/10 text-xs animate-pulse">
                    💬
                  </span>
                  <span className="text-sm font-semibold tracking-wide">Book My Project</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-200/80">
                <span className="rounded-full border border-slate-500/40 bg-slate-900/40 px-3 py-1">
                  Direct WhatsApp
                </span>
                <span className="rounded-full border border-slate-500/40 bg-slate-900/40 px-3 py-1">
                  No Plagiarism
                </span>
                <span className="rounded-full border border-slate-500/40 bg-slate-900/40 px-3 py-1">
                  Student Pricing
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Footer note */}
        <footer className="mt-8 sm:mt-10 md:mt-12 flex flex-col items-center gap-2 text-center">
          <span className="text-[11px] font-semibold tracking-[0.22em] text-slate-500">
            Authorized Student Academic Partner
          </span>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md">
            Hard work is for the grades, smart work is for the degree.
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;


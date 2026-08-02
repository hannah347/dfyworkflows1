import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import {
  ArrowRight,
  Check,
  PhoneMissed,
  MessageSquare,
  CalendarCheck,
  Star,
  Repeat,
  Gift,
  Users,
  Globe,
  BarChart3,
  Bot,
  Zap,
  ClipboardList,
  Rocket,
} from "lucide-react";

const CALENDLY_URL = "https://calendly.com/your-placeholder/discovery-call";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DFY Workflows — Done-For-You Automation for Studios" },
      {
        name: "description",
        content:
          "We install the booking, retention, and growth automations studios need — done for you. Stop losing money to missed calls, no-shows, and cold leads.",
      },
      { property: "og:title", content: "DFY Workflows — Done-For-You Automation for Studios" },
      {
        property: "og:description",
        content:
          "We install the booking, retention, and growth automations studios need — done for you. Stop losing money to missed calls, no-shows, and cold leads.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

function Landing() {
  useEffect(() => {
    // Load Calendly widget script
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
    const link = document.createElement("link");
    link.href = "https://assets.calendly.com/assets/external/widget.css";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    return () => {
      document.body.removeChild(script);
      document.head.removeChild(link);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <WhatWeDo />
      <HowItWorks />
      <SocialProof />
      <Pricing />
      <FAQ />
      <BookCTA />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-display font-bold text-lg">
          <span className="inline-block w-2.5 h-2.5 rounded-sm bg-primary" />
          DFY Workflows
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#offers" className="hover:text-foreground transition-colors">Offers</a>
          <a href="#process" className="hover:text-foreground transition-colors">Process</a>
          <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
          <a href="#faq" className="hover:text-foreground transition-colors">FAQ</a>
        </nav>
        <a
          href="#book"
          className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition"
        >
          Book a call <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
      <div className="mx-auto max-w-6xl px-6 pt-24 pb-28 md:pt-32 md:pb-36 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          Done-for-you automated systems
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight max-w-4xl mx-auto leading-[1.05]">
          Multiply revenue, retention and growth <span className="text-primary">with less work</span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          We install fully custom automations, landing pages and CRMs your business needs — end-to-end, done for you. No dashboards to babysit. No zaps to duct-tape.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#book"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-elegant hover:opacity-90 transition"
          >
            Book a free discovery call <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#offers"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-6 py-3 text-sm font-semibold hover:bg-muted transition"
          >
            Learn more
          </a>
        </div>
        <div className="mt-14 grid grid-cols-3 gap-4 max-w-2xl mx-auto text-left">
          {[
            { k: "30%+", v: "fewer no-shows" },
            { k: "2-4x", v: "review volume" },
            { k: "< 72 hours", v: "to go live" },
          ].map((s) => (
            <div key={s.v} className="rounded-lg border border-border bg-card/60 backdrop-blur px-4 py-3">
              <div className="text-2xl font-bold font-display text-primary">{s.k}</div>
              <div className="text-xs text-muted-foreground">{s.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhatWeDo() {
  const tiers = [
    {
      name: "Essentials",
      price: "\n",
      tag: "Level 1",
      for: "Solo practitioners or 1–2 person businesses who are losing bookings to basic communication gaps.",
      features: [
        "Missed-call text-back",
        "Client win-back campaigns (60/90/180-day triggers)",
        "Two-way SMS + web chat widget",
        "Automated appointment reminders & confirmations",
        "Simple GHL booking calendar integration",
        "Google review request automation",
      ],
      problem: "Stop losing money on the calls, no-shows, and missing reviews that are pure leakage — no strategy required, just plumbing.",
    },
    {
      name: "Growth + Retention",
      price: "\n",
      tag: "Level 2 · Most popular",
      highlight: true,
      for: "Established businesses that have steady traffic but no system for retention or referrals.",
      features: [
        "Everything in Level 1",
        "Birthday & anniversary automated offers",
        "Referral request automation",
        "Lead nurture sequence for un-booked inquiries",
        "Basic website or landing page (booking-optimized, mobile-first)",
        "Monthly performance report",
      ],
      problem: "Turn one-time clients into repeat clients and convert the \"thinking about it\" leads that currently go cold.",
    },
    {
      name: "Scaling Partner",
      price: "\n",
      tag: "Level 3",
      for: "Multi-location or higher-revenue businesses ready to run marketing like a real growth channel, not an afterthought.",
      features: [
        "Everything in Level 2",
        "Custom website with full booking, packages, gift cards, memberships",
        "Membership & package retention automation",
        "Paid ad funnels (Meta/Google) into GHL",
        "AI voice/chat receptionist for after-hours",
        "Custom reporting dashboard",
        "Quarterly strategy call",
      ],
      problem: "Replace scattered tools and manual follow-up with one system that runs bookings, retention, and growth together.",
    },
  ];

  return (
    <section id="offers" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="What we do"
          title="DFY Workflows is an automation agency that builds and integrates custom, automated systems that save time and multiply revenue."
          subtitle="Three levels. Pick the one that fits."
        />
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`relative rounded-2xl border p-8 flex flex-col ${
                t.highlight
                  ? "border-primary bg-card shadow-elegant"
                  : "border-border bg-card"
              }`}
            >
              <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">
                {t.tag}
              </div>
              <h3 className="text-2xl font-bold">{t.name}</h3>
              <div className="mt-2 text-sm text-muted-foreground">{t.price}</div>
              <p className="mt-4 text-sm text-foreground/80">{t.for}</p>
              <ul className="mt-6 space-y-3 flex-1">
                {t.features.map((f) => (
                  <li key={f} className="flex gap-3 text-sm">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-6 border-t border-border text-sm text-muted-foreground italic">
                {t.problem}
              </div>
              <a
                href="#book"
                className={`mt-6 inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition ${
                  t.highlight
                    ? "bg-primary text-primary-foreground hover:opacity-90"
                    : "border border-border hover:bg-muted"
                }`}
              >
                Get started <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>

        <FeatureIcons />
      </div>
    </section>
  );
}

function FeatureIcons() {
  const items = [
    { icon: PhoneMissed, label: "Missed-call text-back" },
    { icon: MessageSquare, label: "SMS + chat" },
    { icon: CalendarCheck, label: "Reminders" },
    { icon: Star, label: "Review capture" },
    { icon: Repeat, label: "Client win-back" },
    { icon: Gift, label: "Birthday/anniversary" },
    { icon: Users, label: "Referrals" },
    { icon: Globe, label: "Landing page" },
    { icon: BarChart3, label: "Reporting" },
    { icon: Bot, label: "AI receptionist" },
  ];
  return (
    <div className="mt-16 rounded-2xl border border-border bg-surface p-8">
      <div className="text-sm font-medium text-muted-foreground mb-6 text-center">
        Everything we install, plug-and-play
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {items.map(({ icon: Icon, label }) => (
          <div key={label} className="flex flex-col items-center gap-2 rounded-lg p-3 text-center">
            <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
              <Icon className="w-5 h-5 text-primary" />
            </div>
            <div className="text-xs font-medium">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HowItWorks() {
  const steps = [
    {
      icon: ClipboardList,
      title: "1. Discovery call",
      desc: "30 minutes. We map your booking flow, current tools, and the leaks costing you money.",
    },
    {
      icon: Zap,
      title: "2. Build & install",
      desc: "We configure GHL, connect your calendar and number, write the copy, and QA every automation.",
    },
    {
      icon: Rocket,
      title: "3. Go live in < 72 hours",
      desc: "You get a walkthrough, a runbook, and monthly reporting. We keep it running — you take the calls.",
    },
  ];
  return (
    <section id="process" className="py-24 md:py-32 bg-surface border-y border-border">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="How it works"
          title="From audit to live automations in under 72 hours."
        />
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {steps.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl bg-card border border-border p-8">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SocialProof() {
  const testimonials = [
    {
      quote:
        "Your testimonial goes here. Replace with a real client quote about how the automations impacted their bookings.",
      name: "Client Name",
      role: "Owner, Studio Name",
    },
    {
      quote:
        "Placeholder for a second testimonial. Something specific — no-show rate dropped, reviews doubled, staff freed up.",
      name: "Client Name",
      role: "Owner, Studio Name",
    },
    {
      quote:
        "Third testimonial placeholder. Ideally quantified: revenue increase, hours saved per week, or churn reduction.",
      name: "Client Name",
      role: "Owner, Studio Name",
    },
  ];
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader eyebrow="Social proof" title="What owners say once the system is running." />
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <figure key={i} className="rounded-2xl border border-border bg-card p-8">
              <div className="flex gap-0.5 text-primary mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <blockquote className="text-sm leading-relaxed text-foreground/90">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 pt-6 border-t border-border">
                <div className="text-sm font-semibold">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const rows = [
    ["Missed-call text-back", true, true, true],
    ["Two-way SMS + web chat", true, true, true],
    ["Appointment reminders & confirmations", true, true, true],
    ["Google review requests", true, true, true],
    ["Client win-back campaigns", true, true, true],
    ["Birthday/anniversary offers", false, true, true],
    ["Referral automation", false, true, true],
    ["Lead nurture sequence", false, true, true],
    ["Basic website or landing page", false, true, true],
    ["Custom website + e-commerce", false, false, true],
    ["Paid ad funnels", false, false, true],
    ["AI receptionist", false, false, true],
    ["Custom dashboard + quarterly strategy", false, false, true],
  ];
  const tiers = [
    { name: "Essentials", price: "$497", sub: "+ $297/mo" },
    { name: "Growth + Retention", price: "$997", sub: "+ $497/mo", highlight: true },
    { name: "Scaling Partner", price: "$1,997", sub: "+ $1,297/mo" },
  ];
  return (
    <section id="pricing" className="py-24 md:py-32 bg-surface border-y border-border">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Packages"
          title="Transparent pricing. Compare at a glance."
          subtitle="Setup covers build and integration. Monthly covers hosting, comms, and ongoing tuning."
        />
        <div className="mt-14 rounded-2xl border border-border bg-card overflow-hidden">
          <div className="grid grid-cols-4 border-b border-border">
            <div className="p-6" />
            {tiers.map((t) => (
              <div
                key={t.name}
                className={`p-6 text-center border-l border-border ${
                  t.highlight ? "bg-primary/5" : ""
                }`}
              >
                <div className="text-sm font-semibold text-muted-foreground">{t.name}</div>
                <div className="mt-2 text-2xl font-bold font-display text-primary">{t.price}</div>
                <div className="text-xs text-muted-foreground">{t.sub}</div>
              </div>
            ))}
          </div>
          {rows.map(([label, ...vals], i) => (
            <div
              key={i}
              className={`grid grid-cols-4 items-center border-b border-border last:border-b-0 text-sm ${
                i % 2 === 1 ? "bg-surface/50" : ""
              }`}
            >
              <div className="p-4 font-medium">{label}</div>
              {vals.map((v, j) => (
                <div
                  key={j}
                  className={`p-4 text-center border-l border-border ${
                    tiers[j].highlight ? "bg-primary/5" : ""
                  }`}
                >
                  {v ? (
                    <Check className="w-4 h-4 text-primary inline" />
                  ) : (
                    <span className="text-muted-foreground/40">—</span>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground text-center">
          Placeholder pricing — actual packages may be customized after discovery.
        </p>
      </div>
    </section>
  );
}

function FAQ() {
  const items = [
    {
      q: "How long does it take to get live?",
      a: "Most Tier 1 and Tier 2 installs go live in under 14 days from the discovery call. Tier 3 (custom site + funnels) usually takes 3–6 weeks depending on scope.",
    },
    {
      q: "Do I need to already use GoHighLevel?",
      a: "No. If you're not on GHL, we provision it under our sub-account, migrate your calendar/number, and manage the tech so you don't have to.",
    },
    {
      q: "Will this replace my staff or my current tools?",
      a: "It replaces the manual follow-up work — texting missed calls back, chasing reviews, sending reminders. Your staff focuses on clients, not admin.",
    },
    {
      q: "What's included in the monthly fee?",
      a: "Hosting, SMS/email sending costs (within reason), platform access, ongoing tuning, and support. No surprise invoices.",
    },
    {
      q: "Can I cancel?",
      a: "Yes. Month-to-month after the initial setup. You keep your data and can export your contact list at any time.",
    },
    {
      q: "Do you work with businesses outside of studios?",
      a: "Our playbook is tuned for appointment-based studios (beauty, wellness, fitness, medical aesthetics), but the same systems apply to any high-frequency service business.",
    },
  ];
  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeader eyebrow="FAQ" title="Answers to the questions we get most." />
        <div className="mt-12 divide-y divide-border border-y border-border">
          {items.map((item) => (
            <details key={item.q} className="group py-6">
              <summary className="flex items-center justify-between cursor-pointer list-none">
                <span className="font-semibold text-base pr-6">{item.q}</span>
                <span className="w-6 h-6 rounded-full border border-border flex items-center justify-center text-muted-foreground group-open:bg-primary group-open:text-primary-foreground group-open:border-primary transition text-lg leading-none">
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function BookCTA() {
  return (
    <section id="book" className="py-24 md:py-32 bg-surface border-t border-border">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeader
          eyebrow="Book a call"
          title="30 minutes. We'll map the leaks and tell you which tier fits."
          subtitle="No pitch deck. If we're not the right fit, we'll tell you."
        />
        <div className="mt-12 rounded-2xl border border-border bg-card overflow-hidden shadow-soft">
          <div
            className="calendly-inline-widget"
            data-url={`${CALENDLY_URL}?hide_gdpr_banner=1&primary_color=a11b1b`}
            style={{ minWidth: "320px", height: "700px" }}
          />
          <noscript>
            <div className="p-8 text-center">
              <a href={CALENDLY_URL} className="text-primary underline font-semibold">
                Book a call on Calendly
              </a>
            </div>
          </noscript>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto max-w-6xl px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2 font-display font-bold text-foreground">
          <span className="inline-block w-2.5 h-2.5 rounded-sm bg-primary" />
          DFY Workflows
        </div>
        <div>© {new Date().getFullYear()} DFY Workflows. All rights reserved.</div>
        <div className="flex gap-6">
          <a href="#offers" className="hover:text-foreground">Offers</a>
          <a href="#pricing" className="hover:text-foreground">Pricing</a>
          <a href="#book" className="hover:text-foreground">Book</a>
        </div>
      </div>
    </footer>
  );
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <div className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">
        {eyebrow}
      </div>
      <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight">{title}</h2>
      {subtitle && <p className="mt-4 text-base text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

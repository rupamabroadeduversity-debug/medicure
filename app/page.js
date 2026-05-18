"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Clock3,
  HeartPulse,
  MapPin,
  MessageCircle,
  Microscope,
  PawPrint,
  PhoneCall,
  ShieldCheck,
  Stethoscope,
  Syringe,
} from "lucide-react";

const services = [
  {
    title: "Consultations",
    description:
      "General checkups and pet health guidance for dogs, cats, birds, and companion animals.",
    icon: Stethoscope,
  },
  {
    title: "Emergency Support",
    description:
      "Built around urgent-care intent, with a call-first flow and fast local access for South Kolkata.",
    icon: HeartPulse,
  },
  {
    title: "Vaccinations",
    description:
      "Preventive care designed for regular pet-parent visits and long-term health maintenance.",
    icon: Syringe,
  },
  {
    title: "Diagnostics",
    description:
      "Diagnostic and treatment support presented in a clearer, easier-to-understand format.",
    icon: Microscope,
  },
  {
    title: "Surgery & Treatment",
    description:
      "Structured service pages can help explain procedures, expectations, and aftercare more clearly.",
    icon: ShieldCheck,
  },
  {
    title: "Bird & Feline Care",
    description:
      "The public clinic profile highlights experience with birds and feline treatment needs.",
    icon: PawPrint,
  },
];

const reviewThemes = [
  "Friendly and polite staff",
  "Quick response",
  "Reasonably priced care",
  "Gentle handling",
  "Supportive team",
  "Experienced doctor",
];

const reasons = [
  {
    title: "Neighborhood trust",
    copy:
      "The brief points to meaningful local review depth and strong South Kolkata relevance instead of generic city-wide positioning.",
  },
  {
    title: "Emergency-first conversion",
    copy:
      "The concept prioritizes call, WhatsApp, and directions before anything else because urgent pet care rarely starts with long-form browsing.",
  },
  {
    title: "Clearer service confidence",
    copy:
      "The mockup adds structure around consultations, diagnostics, surgery, and preventive care so pet parents can act faster.",
  },
];

const faqs = [
  {
    question: "How should emergency care be presented?",
    answer:
      "This concept treats emergency support as the first decision path, with a clear note that pet parents should call first to confirm immediate availability.",
  },
  {
    question: "Why does the page focus so much on location?",
    answer:
      "The brief flagged inconsistent address data across public listings, so the mockup uses local landmarks and service-area context to reduce confusion.",
  },
  {
    question: "Why are there no made-up testimonials or awards?",
    answer:
      "The brief specifically asked for a concept built on verified public signals only, so this page uses review themes and real service positioning instead of invented claims.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function FadeIn({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

function SectionEyebrow({ children }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/65 px-4 py-2 text-[0.68rem] font-bold uppercase tracking-[0.28em] text-[var(--ink-soft)] shadow-[0_8px_24px_rgba(26,74,71,0.08)] backdrop-blur">
      <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <main className="relative overflow-x-clip bg-[var(--background)] text-[var(--foreground)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[38rem] bg-[radial-gradient(circle_at_top_left,_rgba(74,168,153,0.24),_transparent_45%),radial-gradient(circle_at_top_right,_rgba(245,196,110,0.2),_transparent_34%),linear-gradient(180deg,_#f6f1e8_0%,_#fffaf3_48%,_#f7fbf8_100%)]" />
      <div className="pointer-events-none absolute left-[-10rem] top-[20rem] -z-10 h-72 w-72 rounded-full bg-[rgba(74,168,153,0.14)] blur-3xl" />
      <div className="pointer-events-none absolute right-[-8rem] top-[42rem] -z-10 h-80 w-80 rounded-full bg-[rgba(245,196,110,0.14)] blur-3xl" />

      <div className="sticky top-0 z-40 border-b border-[var(--line)] bg-[rgba(255,250,243,0.82)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--brand)] text-white shadow-[0_16px_36px_rgba(26,74,71,0.25)]">
              <PawPrint className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--ink-soft)]">
                Medicure Pet Clinic
              </p>
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
                Regent Estate, Kolkata
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-6 text-sm text-[var(--ink-soft)] md:flex">
            <a className="transition hover:text-[var(--brand)]" href="#services">
              Services
            </a>
            <a className="transition hover:text-[var(--brand)]" href="#reviews">
              Reviews
            </a>
            <a className="transition hover:text-[var(--brand)]" href="#visit">
              Visit
            </a>
          </div>

          <a
            href="tel:+918777483743"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--brand)] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_18px_30px_rgba(26,74,71,0.22)] transition hover:bg-[var(--brand-deep)]"
          >
            <PhoneCall className="h-4 w-4" />
            Call now
          </a>
        </div>
      </div>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:pb-24 lg:pt-16">
        <FadeIn className="flex flex-col justify-center">
          <SectionEyebrow>24-hour pet care concept</SectionEyebrow>
          <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-[0.94] tracking-[-0.05em] text-[var(--ink)] [font-family:var(--font-display)] sm:text-6xl lg:text-7xl">
            24-Hour pet care in South Kolkata when your pet needs help fast.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--ink-soft)] sm:text-xl">
            A tailored homepage concept for Medicure Pet Clinic built around
            urgent action, neighborhood trust, and clearer service confidence
            for pet parents in Regent Estate, Jadavpur, Santoshpur, and nearby
            South Kolkata areas.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="tel:+918777483743"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_20px_36px_rgba(26,74,71,0.22)] transition hover:bg-[var(--brand-deep)]"
            >
              <PhoneCall className="h-4 w-4" />
              Call Now
            </a>
            <a
              href="https://wa.me/918777483743"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--line-strong)] bg-white px-6 py-3.5 text-sm font-semibold text-[#1c3331] shadow-[0_10px_24px_rgba(26,74,71,0.08)] transition hover:border-[var(--brand)] hover:text-[#1f5c59]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Medicure+Pet+Clinic+Sree+Colony+Regent+Estate+Kolkata"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-transparent bg-[var(--sand-strong)] px-6 py-3.5 text-sm font-semibold text-[#1c3331] shadow-[0_10px_24px_rgba(26,74,71,0.08)] transition hover:bg-[var(--sand)]"
            >
              <MapPin className="h-4 w-4" />
              Get Directions
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {[
              "4.5 Google rating",
              "169 public reviews",
              "Since 2018",
              "South Kolkata focus",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-[var(--line)] bg-white/75 px-4 py-2 text-sm text-[var(--ink-soft)] shadow-[0_10px_24px_rgba(26,74,71,0.06)]"
              >
                {item}
              </span>
            ))}
          </div>
        </FadeIn>

        <FadeIn className="relative" delay={0.1}>
          <motion.div
            className="absolute right-6 top-6 hidden h-24 w-24 rounded-full bg-[rgba(74,168,153,0.16)] blur-2xl sm:block"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative overflow-hidden rounded-[2rem] border border-[rgba(26,74,71,0.1)] bg-[linear-gradient(180deg,rgba(26,74,71,0.96),rgba(20,58,56,0.96))] p-6 text-white shadow-[0_30px_80px_rgba(26,74,71,0.2)] sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-[rgba(255,255,255,0.66)]">
                  Immediate help
                </p>
                <h2 className="mt-3 text-3xl font-semibold leading-tight [font-family:var(--font-display)]">
                  Fast, local, mobile-first support for worried pet parents.
                </h2>
              </div>
              <div className="rounded-2xl bg-white/10 p-3">
                <HeartPulse className="h-6 w-6" />
              </div>
            </div>

            <div className="mt-8 space-y-4">
              {[
                {
                  title: "Public listings note",
                  detail:
                    "Open 24 hrs appears on public listings. The design encourages calling first to confirm immediate availability.",
                  icon: Clock3,
                },
                {
                  title: "Location clarity",
                  detail:
                    "Regent Estate, near Lalka Water Tank, is used prominently to reduce confusion caused by inconsistent listing data.",
                  icon: MapPin,
                },
                {
                  title: "Trust signals",
                  detail:
                    "Real review themes, doctor association, and service clarity are surfaced before long-scroll browsing begins.",
                  icon: BadgeCheck,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-[1.4rem] border border-white/10 bg-white/8 p-4 backdrop-blur"
                  >
                    <div className="flex items-center gap-3">
                      <div className="rounded-2xl bg-white/12 p-2.5">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="font-semibold">{item.title}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-[rgba(255,255,255,0.74)]">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a
                href="tel:+918777483743"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#163f3d] transition hover:bg-[var(--sand)]"
              >
                <PhoneCall className="h-4 w-4" />
                Call 8777483743
              </a>
              <a
                href="#visit"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/14 bg-transparent px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/8"
              >
                Visit details
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="grid gap-4 rounded-[2rem] border border-[var(--line)] bg-white/86 p-5 shadow-[0_20px_50px_rgba(26,74,71,0.06)] backdrop-blur sm:grid-cols-2 lg:grid-cols-4 lg:p-6">
          {[
            {
              label: "Care model",
              value: "Experienced doctor, paravets, and support-led flow",
            },
            {
              label: "Primary audience",
              value: "Pet parents in South Kolkata neighborhoods",
            },
            {
              label: "Decision path",
              value: "Call, WhatsApp, and directions before deep browsing",
            },
            {
              label: "Biggest UX fix",
              value: "Make urgent care and service trust instantly visible",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-[1.4rem] border border-[var(--line)] bg-[var(--cream)] p-4"
            >
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--muted)]">
                {item.label}
              </p>
              <p className="mt-3 text-base font-semibold leading-7 text-[var(--ink)]">
                {item.value}
              </p>
            </div>
          ))}
        </FadeIn>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8" id="services">
        <FadeIn className="max-w-3xl">
          <SectionEyebrow>What to feature</SectionEyebrow>
          <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.04em] text-[var(--ink)] [font-family:var(--font-display)] sm:text-5xl">
            Clear service architecture that helps anxious pet parents move
            faster.
          </h2>
          <p className="mt-5 text-lg leading-8 text-[var(--ink-soft)]">
            The concept organizes Medicure around the services the brief says
            should lead conversion: consultations, emergency support,
            diagnostics, surgery, vaccination, and care for birds and cats.
          </p>
        </FadeIn>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <FadeIn key={service.title} delay={index * 0.05}>
                <div className="group h-full rounded-[1.8rem] border border-[var(--line)] bg-white p-6 shadow-[0_20px_40px_rgba(26,74,71,0.05)] transition hover:-translate-y-1 hover:border-[rgba(26,74,71,0.16)] hover:shadow-[0_28px_60px_rgba(26,74,71,0.1)]">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--mint)] text-[var(--brand)]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold tracking-[-0.03em] text-[var(--ink)] [font-family:var(--font-display)]">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-[var(--ink-soft)]">
                    {service.description}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-6 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:px-8 lg:py-12" id="reviews">
        <FadeIn className="rounded-[2rem] border border-[var(--line)] bg-[var(--ink)] p-8 text-white shadow-[0_30px_70px_rgba(26,74,71,0.18)]">
          <SectionEyebrow>Local trust</SectionEyebrow>
          <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.04em] [font-family:var(--font-display)]">
            Real review language should do more of the reassuring.
          </h2>
          <p className="mt-5 text-lg leading-8 text-[rgba(255,255,255,0.72)]">
            Instead of invented testimonials, this concept turns repeated
            public-review patterns into conversion-friendly trust cues that feel
            grounded and specific.
          </p>
          <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-white/7 p-5">
            <p className="text-sm uppercase tracking-[0.22em] text-[rgba(255,255,255,0.56)]">
              Public review snapshot
            </p>
            <div className="mt-4 flex items-end gap-3">
              <span className="text-5xl font-semibold [font-family:var(--font-display)]">
                4.5
              </span>
              <span className="pb-1 text-sm text-[rgba(255,255,255,0.7)]">
                Google rating
              </span>
            </div>
            <p className="mt-3 text-sm leading-7 text-[rgba(255,255,255,0.68)]">
              The lead brief lists 169 reviews and strong local trust. This
              concept uses that proof without overclaiming or inventing new
              numbers.
            </p>
          </div>
        </FadeIn>

        <div className="grid gap-4 md:grid-cols-2">
          {reviewThemes.map((theme, index) => (
            <FadeIn key={theme} delay={index * 0.04}>
              <div className="flex h-full gap-4 rounded-[1.6rem] border border-[var(--line)] bg-white p-5 shadow-[0_18px_42px_rgba(26,74,71,0.05)]">
                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--sand)] text-[var(--brand-deep)]">
                  <BadgeCheck className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-lg font-semibold text-[var(--ink)]">
                    {theme}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">
                    Presented as a trust theme drawn from public review patterns,
                    not as a fabricated named testimonial.
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <FadeIn className="grid gap-5 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className="rounded-[1.8rem] border border-[var(--line)] bg-[linear-gradient(180deg,#fffdf9_0%,#f6fbf7_100%)] p-6 shadow-[0_18px_44px_rgba(26,74,71,0.05)]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--mint)] text-[var(--brand)]">
                {index === 0 ? (
                  <MapPin className="h-5 w-5" />
                ) : index === 1 ? (
                  <PhoneCall className="h-5 w-5" />
                ) : (
                  <ShieldCheck className="h-5 w-5" />
                )}
              </div>
              <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-[var(--ink)] [font-family:var(--font-display)]">
                {reason.title}
              </h3>
              <p className="mt-4 text-base leading-7 text-[var(--ink-soft)]">
                {reason.copy}
              </p>
            </div>
          ))}
        </FadeIn>
      </section>

      <section
        className="mx-auto grid max-w-7xl gap-8 px-4 py-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8"
        id="visit"
      >
        <FadeIn className="rounded-[2rem] border border-[var(--line)] bg-white p-8 shadow-[0_22px_52px_rgba(26,74,71,0.06)]">
          <SectionEyebrow>Visit & contact</SectionEyebrow>
          <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.04em] text-[var(--ink)] [font-family:var(--font-display)]">
            Built to reduce hesitation at the exact moment someone needs help.
          </h2>
          <div className="mt-8 space-y-6">
            <div className="rounded-[1.5rem] bg-[var(--cream)] p-5">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--muted)]">
                Address focus
              </p>
              <p className="mt-3 text-lg font-semibold text-[var(--ink)]">
                Medicure Pet Clinic, Sree Colony, Regent Estate, Kolkata
              </p>
              <p className="mt-2 text-sm leading-7 text-[var(--ink-soft)]">
                Near Lalka Water Tank, with South Kolkata locality cues surfaced
                more clearly than the current directory-led journey.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                "Call-first path for emergencies",
                "One-tap mobile CTA buttons",
                "Clear map and area context",
                "Better service trust at a glance",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-[1.3rem] border border-[var(--line)] p-4"
                >
                  <BadgeCheck className="mt-1 h-4 w-4 shrink-0 text-[var(--brand)]" />
                  <p className="text-sm leading-7 text-[var(--ink-soft)]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn className="rounded-[2rem] border border-[var(--line)] bg-[var(--cream)] p-6 shadow-[0_22px_52px_rgba(26,74,71,0.05)]">
          <div className="rounded-[1.6rem] border border-[rgba(26,74,71,0.08)] bg-white p-6">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[var(--muted)]">
              Quick actions
            </p>
            <div className="mt-5 space-y-3">
              <a
                href="tel:+918777483743"
                className="flex items-center justify-between rounded-[1.2rem] bg-[var(--brand)] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[var(--brand-deep)]"
              >
                Call for help
                <PhoneCall className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/918777483743"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-[1.2rem] border border-[var(--line-strong)] bg-white px-5 py-4 text-sm font-semibold text-[#1c3331] shadow-[0_10px_24px_rgba(26,74,71,0.08)] transition hover:border-[var(--brand)] hover:text-[#1f5c59]"
              >
                WhatsApp the clinic
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Medicure+Pet+Clinic+Sree+Colony+Regent+Estate+Kolkata"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-[1.2rem] border border-[var(--line)] bg-[var(--sand)] px-5 py-4 text-sm font-semibold text-[#1c3331] shadow-[0_10px_24px_rgba(26,74,71,0.08)] transition hover:bg-[var(--sand-strong)]"
              >
                Open directions
                <MapPin className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-6 rounded-[1.6rem] border border-[rgba(26,74,71,0.08)] bg-white p-6">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[var(--muted)]">
              Publicly listed signals
            </p>
            <div className="mt-5 space-y-4">
              {[
                "24-hour listing signal",
                "Emergency care positioning",
                "Meaningful local reviews",
                "Affordable-care perception",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--mint)] text-[var(--brand)]">
                    <BadgeCheck className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium text-[var(--ink-soft)]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
        <FadeIn className="text-center">
          <SectionEyebrow>FAQ</SectionEyebrow>
          <h2 className="mt-5 text-4xl font-semibold tracking-[-0.04em] text-[var(--ink)] [font-family:var(--font-display)] sm:text-5xl">
            A cleaner site can answer the right questions earlier.
          </h2>
        </FadeIn>
        <div className="mt-10 space-y-4">
          {faqs.map((item, index) => (
            <FadeIn key={item.question} delay={index * 0.04}>
              <details className="group rounded-[1.6rem] border border-[var(--line)] bg-white p-6 shadow-[0_18px_44px_rgba(26,74,71,0.05)]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-lg font-semibold text-[var(--ink)] marker:hidden">
                  {item.question}
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--cream)] text-[var(--brand)] transition group-open:rotate-90">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </summary>
                <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--ink-soft)]">
                  {item.answer}
                </p>
              </details>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-28 sm:px-6 lg:px-8">
        <FadeIn className="overflow-hidden rounded-[2.2rem] border border-[rgba(26,74,71,0.12)] bg-[linear-gradient(135deg,#163f3d_0%,#205754_55%,#2c6d67_100%)] p-8 text-white shadow-[0_30px_80px_rgba(26,74,71,0.18)] sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-[rgba(255,255,255,0.58)]">
                Mockup direction
              </p>
              <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.04em] [font-family:var(--font-display)] sm:text-5xl">
                A calmer, faster, more credible website can turn existing trust
                into more direct calls and visits.
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-[rgba(255,255,255,0.72)]">
                Designed around real signals from the research brief: local
                review strength, emergency intent, neighborhood specificity, and
                the need for a stronger mobile-first booking flow.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href="tel:+918777483743"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#163f3d] transition hover:bg-[var(--sand)]"
              >
                <PhoneCall className="h-4 w-4" />
                Call Now
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Medicure+Pet+Clinic+Sree+Colony+Regent+Estate+Kolkata"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/16 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/8"
              >
                Find the clinic
              </a>
            </div>
          </div>
        </FadeIn>
      </section>

      <footer className="border-t border-[var(--line)] bg-white/72">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-sm text-[var(--muted)] sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>
            Concept mockup by Pantechsoft. This design study is not affiliated
            with Medicure Pet Clinic.
          </p>
          <p>
            Built as a static, responsive homepage concept from the research
            brief only.
          </p>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--line)] bg-[rgba(255,250,243,0.94)] p-3 backdrop-blur md:hidden">
        <div className="mx-auto flex max-w-md gap-3">
          <a
            href="tel:+918777483743"
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-4 py-3 text-sm font-semibold text-white"
          >
            <PhoneCall className="h-4 w-4" />
            Call
          </a>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Medicure+Pet+Clinic+Sree+Colony+Regent+Estate+Kolkata"
            target="_blank"
            rel="noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[var(--line-strong)] bg-white px-4 py-3 text-sm font-semibold text-[#1c3331] shadow-[0_10px_24px_rgba(26,74,71,0.08)]"
          >
            <MapPin className="h-4 w-4" />
            Directions
          </a>
        </div>
      </div>
    </main>
  );
}

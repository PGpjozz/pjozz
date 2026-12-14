"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Clock,
  Cpu,
  FileSignature,
  Layers,
  MapPin,
  MessageSquare,
  Network,
  Rocket,
  Search,
  Sparkles,
  Wrench,
  Zap,
} from "lucide-react";

import { Reveal } from "@/components/marketing/Reveal";
import { whatsappHref } from "@/lib/marketing/links";
import { testimonials } from "@/lib/marketing/content";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const OVERVIEW = [
  { title: "AI Systems", desc: "Grounded LLM workflows, lead scoring, and operator copilots.", icon: Cpu, slug: "ai-systems" },
  { title: "Automation", desc: "Orchestration across CRM, finance, and ops — fewer handoffs.", icon: Zap, slug: "automation" },
  { title: "Web & Apps", desc: "Customer portals, operator dashboards, and APIs.", icon: Layers, slug: "web-app" },
  { title: "Networks & CCTV", desc: "Connectivity and surveillance that survive load-shedding.", icon: Network, slug: "infrastructure" },
] as const;

const TRUST = [
  { icon: Clock, label: "Reply within 1 business day" },
  { icon: FileSignature, label: "Fixed-scope milestones" },
  { icon: MapPin, label: "Johannesburg & Soweto based" },
] as const;

const PROCESS = [
  {
    icon: Search,
    title: "Discover",
    desc: "A free call to map your workflow, constraints, and what success looks like in rands or hours saved.",
  },
  {
    icon: FileSignature,
    title: "Propose",
    desc: "A clear proposal via secure link — scope, milestones, and pricing you can approve or question line by line.",
  },
  {
    icon: Wrench,
    title: "Build",
    desc: "Short delivery cycles with demos along the way, so you see progress instead of hearing about it.",
  },
  {
    icon: Rocket,
    title: "Launch & support",
    desc: "Documented handover, training for your team, and optional support so the system keeps earning its keep.",
  },
] as const;

const PIPELINE = [
  { stage: "New", count: 12, w: "w-full" },
  { stage: "Qualified", count: 8, w: "w-2/3" },
  { stage: "Proposal", count: 5, w: "w-5/12" },
  { stage: "Won", count: 3, w: "w-1/4" },
] as const;

const BARS = [38, 52, 44, 63, 58, 72, 81] as const;

const ctaPrimary = "bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-lg shadow-cyan-500/20 hover:opacity-95";

/** Stylised product mock — purely illustrative, rendered in HTML so it stays crisp and lightweight. */
function HeroVisual() {
  return (
    <div aria-hidden className="relative">
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-cyan-500/20 via-transparent to-violet-500/20 blur-2xl" />
      <div className="relative rounded-2xl border border-white/10 bg-[#0b1120]/90 p-5 shadow-2xl backdrop-blur">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          <span className="ml-3 text-[11px] font-medium text-slate-500">Operations overview</span>
          <span className="ml-auto rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-slate-500">Sample data</span>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            { k: "Pipeline", v: "R 1.2m" },
            { k: "Win rate", v: "38%" },
            { k: "Hours saved", v: "64/mo" },
          ].map((m) => (
            <div key={m.k} className="rounded-lg border border-white/[0.06] bg-white/[0.03] p-3">
              <p className="text-[10px] uppercase tracking-wider text-slate-500">{m.k}</p>
              <p className="mt-1 font-heading text-base font-semibold text-white">{m.v}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
          <p className="text-[10px] uppercase tracking-wider text-slate-500">Pipeline by stage</p>
          <div className="mt-3 space-y-2">
            {PIPELINE.map((p) => (
              <div key={p.stage} className="flex items-center gap-3">
                <span className="w-16 text-[11px] text-slate-400">{p.stage}</span>
                <div className="h-2 flex-1 rounded-full bg-white/[0.04]">
                  <div className={cn("h-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500", p.w)} />
                </div>
                <span className="w-5 text-right text-[11px] tabular-nums text-slate-400">{p.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-start gap-3 rounded-lg border border-cyan-500/20 bg-cyan-500/[0.06] p-3">
          <Bot className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
          <p className="text-[12px] leading-relaxed text-slate-300">
            <span className="font-medium text-cyan-200">AI brief:</span> 3 proposals viewed but unsigned this week —
            follow-up drafts are ready for review.
          </p>
        </div>
      </div>
    </div>
  );
}

export function HomeView() {
  const wa = whatsappHref();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-cyan-500/10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_-30%,rgba(34,211,238,0.18),transparent)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_100%_0%,rgba(167,139,250,0.14),transparent)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 pt-14 md:px-6 md:pb-28 md:pt-24 lg:grid-cols-[1.15fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              AI · Automation · Software · Infrastructure
            </p>
            <h1 className="mt-6 text-balance bg-gradient-to-br from-white via-white to-slate-400 bg-clip-text font-heading text-4xl font-semibold tracking-tight text-transparent sm:text-5xl lg:text-6xl">
              We build intelligent systems that grow your business
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
              AI-powered workflows, custom software, and infrastructure for South African businesses — delivered from
              Johannesburg &amp; Soweto, measured on your P&amp;L.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className={cn(buttonVariants({ size: "xl" }), ctaPrimary)}>
                Get a free quote <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <a
                href={wa}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "xl" }),
                  "border-cyan-500/40 bg-transparent text-cyan-200 hover:bg-cyan-500/10 hover:text-cyan-100"
                )}
              >
                <MessageSquare className="h-4 w-4" aria-hidden />
                WhatsApp us
              </a>
            </div>
            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
              {TRUST.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-cyan-400/80" aria-hidden />
                  {label}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="hidden lg:block"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <HeroVisual />
          </motion.div>
        </div>
      </section>

      {/* Services overview */}
      <section className="border-b border-white/5 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">What we do</p>
              <h2 className="mt-3 font-heading text-2xl font-semibold text-white md:text-3xl">Capabilities</h2>
              <p className="mt-2 max-w-2xl text-slate-400">
                Everything we ship pushes revenue, reliability, or velocity — usually all three.
              </p>
            </div>
            <Link href="/services" className="inline-flex items-center gap-1 text-sm font-medium text-cyan-300 hover:text-cyan-200">
              All services <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {OVERVIEW.map(({ title, desc, icon: Icon, slug }) => (
              <Reveal key={title}>
                <Link
                  href={`/services#${slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-white/[0.07] bg-gradient-to-b from-white/[0.06] to-transparent p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-[0_0_40px_-12px_rgba(34,211,238,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10">
                    <Icon className="h-5 w-5 text-cyan-300 transition-colors group-hover:text-violet-300" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{desc}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-slate-300 transition-colors group-hover:text-cyan-300">
                    Learn more <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="border-b border-white/5 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <Reveal className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-400">Why Pjozz</p>
              <h2 className="mt-3 font-heading text-2xl font-semibold text-white md:text-3xl">What makes us different</h2>
              <ul className="mt-8 space-y-6 text-slate-300">
                <li className="flex gap-4">
                  <BarChart3 className="mt-0.5 h-5 w-5 shrink-0 text-violet-400" aria-hidden />
                  <span>
                    <strong className="text-white">Revenue-aware systems</strong> — we trace outcomes to pipeline, cash
                    collection, and delivery milestones, not vanity metrics.
                  </span>
                </li>
                <li className="flex gap-4">
                  <Bot className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" aria-hidden />
                  <span>
                    <strong className="text-white">AI that ships</strong> — grounded workflows, evaluation, and guardrails
                    so models stay aligned with your business.
                  </span>
                </li>
                <li className="flex gap-4">
                  <MessageSquare className="mt-0.5 h-5 w-5 shrink-0 text-violet-400" aria-hidden />
                  <span>
                    <strong className="text-white">Real-time insight</strong> — dashboards and alerts your team actually
                    opens, fed by the same CRM our operators use.
                  </span>
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-950/40 to-cyan-950/30 p-8 md:p-10">
              <p className="text-sm font-medium uppercase tracking-widest text-cyan-300/90">Operator-grade</p>
              <p className="mt-3 text-xl font-medium text-white">One backbone from first lead to project delivery.</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                {[
                  "Your website enquiry becomes a CRM record instantly",
                  "Proposals arrive as secure links you can accept online",
                  "Acceptance triggers kickoff — no black-hole email threads",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/projects"
                className={cn(buttonVariants({ variant: "secondary", size: "xl" }), "mt-8 w-full sm:w-auto")}
              >
                See our projects
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="border-b border-white/5 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">How we work</p>
            <h2 className="mt-3 font-heading text-2xl font-semibold text-white md:text-3xl">
              From first call to live system
            </h2>
            <p className="mt-2 text-slate-400">A simple, transparent path — you always know what happens next and what it costs.</p>
          </Reveal>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map(({ icon: Icon, title, desc }, i) => (
              <Reveal key={title}>
                <li className="relative h-full rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20">
                      <Icon className="h-5 w-5 text-cyan-200" aria-hidden />
                    </span>
                    <span className="font-mono text-sm text-slate-600">0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{desc}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Demo / showcase */}
      <section className="border-b border-white/5 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <Reveal className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-400">Try it</p>
            <h2 className="mt-3 font-heading text-2xl font-semibold text-white md:text-3xl">See the stack in action</h2>
            <p className="mx-auto mt-2 max-w-2xl text-slate-400">
              A live AI demo and a look at the dashboards — wired to the same platform we run internally.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col rounded-2xl border border-cyan-500/20 bg-[#0c1222] p-6 md:p-8">
                <div className="flex items-center gap-2 text-sm font-medium text-cyan-300">
                  <Bot className="h-4 w-4" aria-hidden />
                  AI assistant (preview)
                </div>
                <div className="mt-6 space-y-3 text-sm" aria-hidden>
                  <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-cyan-600/30 px-4 py-2.5 text-cyan-50">
                    Which leads should we follow up today?
                  </div>
                  <div className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.04] px-4 py-2.5 text-slate-300">
                    Three warm leads opened proposals in the last 48h. I&apos;ve drafted follow-ups ranked by deal value.
                  </div>
                </div>
                <p className="mt-6 text-sm text-slate-400">Try the guided demo with sample responses — no sign-up needed.</p>
                <div className="mt-6 flex flex-1 flex-col justify-end">
                  <Link href="/demo" className={cn(buttonVariants({ size: "xl" }), "w-full bg-cyan-600 text-white hover:bg-cyan-500")}>
                    Open AI demo
                  </Link>
                </div>
              </div>
            </Reveal>
            <Reveal>
              <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-[#0c1222] p-6 md:p-8">
                <div className="flex items-center gap-2 text-sm font-medium text-violet-300">
                  <BarChart3 className="h-4 w-4" aria-hidden />
                  Dashboard preview
                </div>
                <div className="mt-6 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4" aria-hidden>
                  <div className="flex items-baseline justify-between">
                    <p className="text-xs text-slate-500">Revenue collected · last 7 weeks</p>
                    <p className="text-xs font-medium text-emerald-400">+24%</p>
                  </div>
                  <div className="mt-4 flex h-28 items-end gap-2">
                    {BARS.map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-md bg-gradient-to-t from-violet-600/60 to-cyan-400/80"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-4 text-xs text-slate-500">Illustrative data — your dashboards are built around your own KPIs.</p>
                <div className="mt-6 flex flex-1 flex-col justify-end">
                  <Link
                    href="/portal"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "xl" }),
                      "w-full border-white/15 bg-transparent text-white hover:bg-white/5"
                    )}
                  >
                    Preview the client portal
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-b border-white/5 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">Testimonials</p>
            <h2 className="mt-3 font-heading text-2xl font-semibold text-white md:text-3xl">What clients say</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={i}>
                <figure className="flex h-full flex-col rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6">
                  <span aria-hidden className="font-heading text-4xl leading-none text-cyan-400/50">
                    &ldquo;
                  </span>
                  <blockquote className="mt-2 flex-1 text-[15px] leading-relaxed text-slate-300">{t.quote}</blockquote>
                  <figcaption className="mt-6 border-t border-white/[0.06] pt-4 text-xs text-slate-500">
                    <span className="block font-medium text-slate-300">{t.author}</span>
                    {t.company}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <Reveal className="relative overflow-hidden rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-950/50 via-[#0b1120] to-violet-950/50 px-6 py-14 text-center md:px-12 md:py-20">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_0%,rgba(34,211,238,0.15),transparent)]" />
            <div className="relative">
              <h2 className="text-balance font-heading text-3xl font-semibold text-white md:text-4xl">
                Ready to upgrade how your business runs?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-slate-400">
                Tell us what you&apos;re building. Discovery calls are free, and you&apos;ll hear back within one business day.
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                <Link href="/contact" className={cn(buttonVariants({ size: "xl" }), ctaPrimary)}>
                  Book a discovery call <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <a
                  href={wa}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "xl" }),
                    "border-violet-500/40 bg-transparent text-white hover:bg-violet-500/10"
                  )}
                >
                  <MessageSquare className="h-4 w-4" aria-hidden />
                  WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

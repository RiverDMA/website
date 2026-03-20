"use client";

import { useState } from "react";
import {
  Shield,
  Eye,
  Crosshair,
  Car,
  Cpu,
  Zap,
  ChevronRight,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Nav from "@/components/elements/sections/nav";
import Footer from "@/components/elements/sections/footer";
import Link from "next/link";
import Image from "next/image";
import { PaymentDialog } from "@/components/elements/payment-dialog";

const features = [
  {
    icon: Eye,
    title: "Player ESP",
    description:
      "Full player visualization with box ESP, skeleton, health bars, name tags, and distance indicators.",
  },
  {
    icon: Crosshair,
    title: "Aimbot",
    description:
      "Smooth, configurable aim assistance with bone selection, FOV control, and prediction.",
  },
  {
    icon: Car,
    title: "Vehicle Mods",
    description:
      "Speed hacks, god mode, teleport to waypoint, and vehicle spawning with full customization.",
  },
  {
    icon: Shield,
    title: "Undetected",
    description:
      "DMA-based memory access operates outside the game's anti-cheat scope. Zero kernel footprint.",
  },
  {
    icon: Cpu,
    title: "DMA Hardware",
    description:
      "Runs on a second PC via PCIe DMA card. Completely invisible to the target system.",
  },
  {
    icon: Zap,
    title: "Low Latency",
    description:
      "Optimized memory reads with intelligent caching. Sub-frame response times for competitive play.",
  },
];

const stats = [
  { label: "Active Users", value: "50+" },
  { label: "Uptime", value: "99.9%" },
  { label: "Features", value: "75+" },
  { label: "Detection Status", value: "UD", highlight: true },
];

type Plan = "day" | "week" | "month" | "three_month" | "lifetime";

const PLANS: {
  id: Plan;
  label: string;
  price: string;
  period: string;
  originalPrice: string;
  popular?: boolean;
}[] = [
  { id: "day", label: "Day", price: "€3.99", period: "/day", originalPrice: "€4.99" },
  { id: "week", label: "Week", price: "€9.99", period: "/week", originalPrice: "€14.99" },
  { id: "month", label: "Month", price: "€19.99", period: "/month", originalPrice: "€29.99", popular: true },
  { id: "three_month", label: "3 Months", price: "€49.99", period: "/3 months", originalPrice: "€59.99" },
  { id: "lifetime", label: "Lifetime", price: "€124.99", period: " once", originalPrice: "€249.99" },
];

const FEATURES: { name: string; plans: Plan[] }[] = [
  { name: "Full feature access", plans: ["day", "week", "month", "three_month", "lifetime"] },
  { name: "Discord support", plans: ["day", "week", "month", "three_month", "lifetime"] },
  { name: "Customer Panel", plans: ["day", "week", "month", "three_month", "lifetime"] },
  { name: "Priority support", plans: ["month", "three_month", "lifetime"] },
];

export default function Home() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<Plan>("month");

  const openCheckout = (plan: Plan) => {
    setSelectedPlan(plan);
    setDialogOpen(true);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Nav />

      <main className="relative z-10">
        <section className="relative flex min-h-[90vh] flex-col items-center justify-center px-6 pt-28 pb-24 text-center md:pt-36 md:pb-32 overflow-hidden">
          <Image
            src="/hero-bg-2.png"
            alt=""
            aria-hidden
            fill
            priority
            sizes="100vw"
            className="pointer-events-none absolute inset-0 z-0 w-full object-cover md:object-right md:object-contain opacity-15"
          />
          <div className="pointer-events-none absolute inset-0 z-0 opacity-20 bg-[radial-gradient(ellipse_80%_50%_at_70%_40%,var(--color-secondary),transparent_50%)]" />
          <div className="pointer-events-none absolute inset-0 z-0 opacity-15 bg-[radial-gradient(ellipse_60%_80%_at_30%_50%,var(--color-secondary),transparent_50%)]" />
          <div
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background: "radial-gradient(ellipse 80% 60% at 50% 40%, transparent 50%, rgba(0,0,0,.3) 100%)",
            }}
          />
          <div className="absolute right-0 top-0 bottom-0 w-[55%] max-w-[800px] overflow-hidden z-0">
            <div
              className="absolute inset-0 opacity-15"
              style={{
                backgroundImage: "radial-gradient(ellipse 100% 100% at 100% 50%, var(--color-secondary), transparent 60%)",
              }}
            />
          </div>

          <div className="relative z-10 flex flex-col items-center">
            <div className="mb-8 inline-flex items-center overflow-hidden rounded-full border border-white/8 bg-white/3 px-4 py-2 backdrop-blur-xl">
              <span className="rounded-full bg-secondary/20 px-2.5 py-0.5 text-xs font-medium text-secondary">
                New
              </span>
              <span className="ml-2 text-sm text-white/90">
                V3 release!
              </span>
            </div>

            <h1 className="max-w-4xl text-6xl font-bold tracking-tighter md:text-8xl lg:text-9xl">
              <span
                className="bg-linear-to-b from-white to-secondary/60 bg-clip-text text-transparent"
              >
                RIVER
              </span>
              <br />
              <span
                className="bg-linear-to-b from-white/90 to-white/40 bg-clip-text text-transparent"
              >
                DMA
              </span>
            </h1>

            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/50">
              The premium FiveM DMA experience.
            </p>

            <Link
              href="/login"
              className="mt-10 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-8 py-4 text-base font-medium text-white/95 backdrop-blur-xl transition-all hover:border-white/20 hover:bg-white/8 hover:shadow-[0_0_30px_rgba(21,117,248,.15)]"
            >
              Start Dominating
              <ChevronRight className="size-4" />
            </Link>
          </div>
        </section>

        <section className="relative z-10 -mt-8 px-6 pb-12">
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-px rounded-xl border border-white/6 bg-white/2 md:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center gap-1 rounded-xl border border-white/4 bg-black/40 px-6 py-6 backdrop-blur-sm"
              >
                <span className="text-2xl font-bold tracking-tight text-secondary">
                  {stat.value}
                </span>
                <span className="text-xs text-muted-foreground tracking-wide uppercase">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="px-6 py-4 md:px-12 lg:px-20">
        </section>

        <section id="features" className="px-6 py-24 md:px-12 md:py-32 lg:px-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-16 text-center">
              <h2 className="text-3xl font-bold tracking-tight text-secondary md:text-4xl">
                Built for <span className="text-cyan">FiveM</span>
              </h2>
              <p className="mt-3 text-muted-foreground">
                Everything you need, nothing you don&apos;t.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="group relative rounded-xl border bg-surface/50 p-6 transition-all duration-300 hover:border-secondary/25 hover:bg-surface-light/50 hover:"
                >
                  <div className="mb-4 inline-flex rounded-lg border border-secondary/15 bg-secondary/5 p-2.5">
                    <feature.icon className="size-5 text-secondary" />
                  </div>
                  <h3 className="mb-2 text-base font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="preview" className="px-6 py-24 md:px-12 md:py-12 lg:px-20">
          <div className="mx-auto max-w-4xl">
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold tracking-tight text-secondary md:text-4xl">
                Preview
              </h2>
              <p className="mt-3 text-muted-foreground">
                See what River DMA can do for you.
              </p>
            </div>
            <div className="overflow-hidden rounded-xl border ">
              <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                <iframe
                  src="https://www.youtube.com/embed/ZXBloEN54PA"
                  className="absolute inset-0 h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="px-6 py-24 md:px-12 lg:px-20">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-secondary md:text-4xl">
              Simple <span className="text-cyan">Pricing</span>
            </h2>
            <p className="mt-3 text-muted-foreground">
              Full access on every plan. No upsells.
            </p>

            <div className="mt-12 overflow-x-auto overflow-y-visible pt-4 rounded-xl border border-border/50">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border/50">
                    <th className="p-5 text-sm font-medium text-muted-foreground">Features</th>
                    {PLANS.map((plan) => (
                      <th
                        key={plan.id}
                        className={`relative p-5 text-center ${plan.popular ? "bg-cyan-500/5" : ""}`}
                      >
                        {plan.popular && (
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary px-3 py-0.5 text-[11px] font-semibold text-secondary-foreground whitespace-nowrap">
                            Most Popular
                          </div>
                        )}
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                          {plan.label}
                        </p>
                        <div className="mt-1">
                          <span className={`text-2xl font-bold ${plan.popular ? "text-secondary" : "text-foreground"}`}>
                            {plan.price}
                          </span>
                          <span className="text-xs text-muted-foreground">{plan.period}</span>
                        </div>
                        <p className="mt-0.5 text-xs text-muted-foreground/50 line-through">
                          {plan.originalPrice}
                        </p>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {FEATURES.map((feature, i) => (
                    <tr
                      key={feature.name}
                      className={i < FEATURES.length - 1 ? "border-b border-border/30" : ""}
                    >
                      <td className="p-4 text-sm text-muted-foreground">{feature.name}</td>
                      {PLANS.map((plan) => (
                        <td
                          key={plan.id}
                          className={`p-4 text-center ${plan.popular ? "bg-cyan-500/5" : ""}`}
                        >
                          {feature.plans.includes(plan.id) ? (
                            <Check className={`mx-auto size-4 ${plan.popular ? "text-secondary" : "text-green-400"}`} />
                          ) : (
                            <span className="text-muted-foreground/30">—</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t border-border/50">
                    <td className="p-5" />
                    {PLANS.map((plan) => (
                      <td key={plan.id} className={`p-5 text-center ${plan.popular ? "bg-cyan-500/5" : ""}`}>
                        <Button
                          className="w-full"
                          variant={plan.popular ? "secondary" : "default"}
                          size="sm"
                          onClick={() => openCheckout(plan.id)}
                        >
                          Purchase
                          <ChevronRight className="size-3.5" />
                        </Button>
                      </td>
                    ))}
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </section>
        <Footer />
      </main>

      <PaymentDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        plan={selectedPlan}
        price={PLANS.find((p) => p.id === selectedPlan)?.price ?? ""}
        planLabel={PLANS.find((p) => p.id === selectedPlan)?.label ?? ""}
      />
    </div>
  );
}

"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Loader2, AlertCircle, ArrowRight } from "lucide-react";
import { FaPaypal, FaStripe } from "react-icons/fa";
import { useRouter } from "next/navigation";

type Plan = "day" | "week" | "month" | "three_month" | "lifetime";

type StripePaymentMethod = {
  id: string;
  label: string;
};

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  plan: Plan;
  price: string;
  planLabel: string;
};

const PAYMENT_METHOD_ICONS: Record<string, string> = {
  card: "💳",
  ideal: "🏦",
  sepa_debit: "🏛",
  bancontact: "🇧🇪",
  giropay: "🇩🇪",
  p24: "🇵🇱",
  sofort: "⚡",
  eps: "🇦🇹",
  klarna: "🛍",
  afterpay_clearpay: "📦",
  affirm: "✅",
  us_bank_account: "🏦",
  bacs_debit: "🇬🇧",
  link: "🔗",
  paypal: "🅿",
  revolut_pay: "💜",
  amazon_pay: "📦",
  cashapp: "💵",
  twint: "🇨🇭",
  multibanco: "🇵🇹",
};

export function PaymentDialog({
  open,
  onOpenChange,
  plan,
  price,
  planLabel,
}: Props) {
  const session = {
    user: {
      email: "max.mustermann@example.com",
    },
  };

  const router = useRouter();
  const email = session?.user?.email ?? "";

  const [stripeMethods, setStripeMethods] = useState<StripePaymentMethod[]>([]);
  const [loadingMethods, setLoadingMethods] = useState(false);
  const [loading, setLoading] = useState<"stripe" | "paypal" | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open && !session) {
      onOpenChange(false);
      router.push("/login");
    }
  }, [open, session, onOpenChange, router]);

  const fetchStripeMethods = useCallback(async () => {
    setLoadingMethods(true);
    try {
      const res = await fetch("/api/stripe/payment-methods");
      const data = (await res.json()) as { methods: StripePaymentMethod[] };
      setStripeMethods(data.methods ?? []);
    } catch {
      setStripeMethods([]);
    } finally {
      setLoadingMethods(false);
    }
  }, []);

  useEffect(() => {
    if (open && session) {
      fetchStripeMethods();
      setError("");
    }
  }, [open, session, fetchStripeMethods]);

  const handleStripe = async () => {
    if (!email) return;
    setLoading("stripe");
    setError("");
    try {
      const res = await fetch("/api/checkout/stripe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan, email }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error ?? "Failed to create Stripe checkout");
      }
    } catch {
      setError("Failed to connect to Stripe");
    } finally {
      setLoading(null);
    }
  };

  const handlePayPal = async () => {
    if (!email) return;
    setLoading("paypal");
    setError("");
    try {
      const res = await fetch("/api/checkout/sellauth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan, email }),
      });
      const data = (await res.json()) as {
        url?: string;
        checkout_url?: string;
        error?: string;
      };
      const url = data.url ?? data.checkout_url;
      if (url) {
        window.location.href = url;
      } else {
        setError(data.error ?? "Failed to create PayPal checkout");
      }
    } catch {
      setError("Failed to connect to checkout");
    } finally {
      setLoading(null);
    }
  };

  if (!session) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-base font-semibold">
            Complete Purchase
          </DialogTitle>
          <DialogDescription>
            {planLabel} plan &mdash;{" "}
            <span className="text-foreground font-medium">{price}</span>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex items-center gap-2 rounded-lg border border-border/50 bg-muted/30 px-3 py-2.5">
            <span className="text-xs text-muted-foreground">Purchasing as</span>
            <span className="text-sm font-medium">{email}</span>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Payment provider
            </p>

            <button
              onClick={handleStripe}
              disabled={loading !== null}
              className="group relative w-full rounded-xl border border-border bg-surface/50 p-4 text-left transition-all hover:border-secondary/40 hover:bg-surface-light/50 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-9 items-center justify-center rounded-lg border border-secondary/15 bg-secondary/5">
                    <FaStripe className="size-4 text-secondary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Stripe
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Secure card & bank payments
                    </p>
                  </div>
                </div>
                {loading === "stripe" ? (
                  <Loader2 className="size-4 animate-spin text-muted-foreground" />
                ) : (
                  <ArrowRight className="size-4 text-muted-foreground" />
                )}
              </div>

              {loadingMethods ? (
                <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Loader2 className="size-3 animate-spin" />
                  Loading payment methods...
                </div>
              ) : stripeMethods.length > 0 ? (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {stripeMethods.map((method) => (
                    <span
                      key={method.id}
                      className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2 py-0.5 text-xs text-muted-foreground"
                    >
                      {PAYMENT_METHOD_ICONS[method.id] ?? "💰"} {method.label}
                    </span>
                  ))}
                </div>
              ) : null}
            </button>

            <button
              onClick={handlePayPal}
              disabled={loading !== null}
              className="group relative w-full rounded-xl border border-border bg-surface/50 p-4 text-left transition-all hover:border-secondary/40 hover:bg-surface-light/50 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-9 items-center justify-center rounded-lg border border-blue-500/15 bg-blue-500/5">
                    <span className="text-base leading-none">
                      <FaPaypal className="size-4 text-blue-500" />
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      PayPal Friends &amp; Family
                    </p>
                    <p className="text-xs text-muted-foreground">
                      No buyer protection &mdash; digital goods only
                    </p>
                  </div>
                </div>
                {loading === "paypal" ? (
                  <Loader2 className="size-4 animate-spin text-muted-foreground" />
                ) : (
                  <ArrowRight className="size-4 text-muted-foreground" />
                )}
              </div>
            </button>
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2.5 text-xs text-destructive">
              <AlertCircle className="size-3.5 shrink-0" />
              {error}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

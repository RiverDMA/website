import Link from "next/link"
import {
  ArrowRight,
  CalendarDays,
  Download,
  FileText,
  KeyRound,
  Settings2,
  Sparkles,
} from "lucide-react"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/seperator"
import { Button } from "@/components/ui/button"

export const dynamic = "force-dynamic"

const mockSession = {
  user: {
    id: "mock-user-id",
    name: "Max Mustermann",
    email: "max.mustermann@example.com",
  },
}

const mockActiveLicense = {
  key: "RIVER-1234-ABCD-5678",
  expiresAt: null as Date | null,
}

const mockTotalLicenses: number = 2

const mockDownload = {
  version: "v2.4.1",
  createdAt: new Date("2025-03-10"),
}

const mockLatestChangelog = {
  version: "v2.4.1",
  createdAt: new Date("2025-03-10"),
}

export default async function DashboardPage() {
  const session = mockSession

  const totalLicenses = mockTotalLicenses
  const activeLicense = mockActiveLicense
  const download = mockDownload
  const latestChangelog = mockLatestChangelog

  const firstName = session.user.name?.split(" ")[0] ?? session.user.name

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="sticky top-0 z-10 flex items-center gap-3 bg-background/90 px-6 py-3 backdrop-blur-md">
        <SidebarTrigger className="-ml-1 text-muted-foreground" />
        <Separator orientation="vertical" className="h-4 mt-2" />
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground/60">
          Dashboard
        </span>
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 py-6">
        <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-card p-8">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(hsl(var(--border)/0.5)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--border)/0.5)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black_20%,transparent_100%)]" />
          <div className="pointer-events-none absolute -left-16 -top-16 h-72 w-72 rounded-full bg-secondary/5 blur-3xl" />

          <div className="relative flex flex-wrap items-end justify-between gap-6">
            <div className="flex flex-col gap-1">
              <h1 className="text-3xl font-extrabold tracking-tight">
                Hey, <span className="text-secondary">{firstName}</span>.
              </h1>
              <p className="text-sm text-muted-foreground">{session.user.email}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button asChild>
                <Link href="/dashboard/config">
                  <Settings2 className="size-4" />
                  DMA Config
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/dashboard/download">
                  <Download className="size-4" />
                  Download
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/dashboard/licenses">
                  <KeyRound className="size-4" />
                  Licenses
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.55fr_1fr]">

          <div className="overflow-hidden rounded-2xl border border-border/50 bg-card">
            <div className="flex items-start justify-between gap-4 border-b border-border/50 px-5 py-4">
              <div>
                <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-muted-foreground/60">
                  Status
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  License health &amp; release availability
                </p>
              </div>
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border/20 bg-secondary/10 text-secondary">
                <Settings2 className="size-4" />
              </div>
            </div>

            <div className="grid gap-3 p-4 sm:grid-cols-2">
              <div className="flex flex-col gap-3 rounded-xl border border-border/50 bg-muted/20 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-[8px] font-semibold uppercase tracking-[0.16em] text-muted-foreground/50">
                      License
                    </p>
                    <p className="mt-1 text-sm font-bold">
                      {activeLicense ? "Active" : "Inactive"}
                    </p>
                  </div>
                  <span
                    className={
                      activeLicense
                        ? "rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[9px] font-semibold text-emerald-400"
                        : "rounded-md border border-destructive/25 bg-destructive/10 px-2 py-0.5 font-mono text-[9px] font-semibold text-destructive"
                    }
                  >
                    {activeLicense ? "ok" : "locked"}
                  </span>
                </div>
                <p className="truncate font-mono text-[10px] text-muted-foreground/50">
                  {activeLicense?.key ?? "No key found"}
                </p>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] text-muted-foreground">
                    {totalLicenses === 0
                      ? "No keys on account."
                      : activeLicense
                      ? "You're good to go."
                      : "Renew to unlock downloads."}
                  </p>
                  <Button
                    asChild
                    size="sm"
                    variant={totalLicenses === 0 ? "default" : "outline"}
                    className="shrink-0"
                  >
                    <Link href={totalLicenses === 0 ? "/#pricing" : "/dashboard/licenses"}>
                      {totalLicenses === 0 ? "Get one" : "Manage"}
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="flex flex-col gap-3 rounded-xl border border-border/50 bg-muted/20 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-[8px] font-semibold uppercase tracking-[0.16em] text-muted-foreground/50">
                      Latest Release
                    </p>
                    <p className="mt-1 text-sm font-bold">RiverDMA Loader</p>
                  </div>
                  <span className="rounded-md border border/20 bg-secondary/10 px-2 py-0.5 font-mono text-[9px] font-semibold text-secondary">
                    {download?.version ?? "—"}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground/50">
                  <CalendarDays className="size-3.5" />
                  {download
                    ? download.createdAt.toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })
                    : "Not published yet"}
                </div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] text-muted-foreground">
                    {download ? "Grab the newest build." : "No builds published yet."}
                  </p>
                  <Button asChild size="sm" className="shrink-0">
                    <Link href="/dashboard/download">
                      <Download className="size-3.5" />
                      Download
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="overflow-hidden rounded-2xl border border-border/50 bg-card">
              <div className="flex items-start justify-between gap-4 border-b border-border/50 px-5 py-4">
                <div>
                  <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-muted-foreground/60">
                    Quick Actions
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Common destinations
                  </p>
                </div>
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border/20 bg-secondary/10 text-secondary">
                  <ArrowRight className="size-4" />
                </div>
              </div>

              <div className="flex flex-col gap-1 p-3">
                {[
                  { href: "/dashboard/licenses", icon: KeyRound, label: "Manage licenses" },
                  { href: "/dashboard/profile", icon: Sparkles, label: "Profile" },
                  { href: "/dashboard/changelogs", icon: FileText, label: "Changelogs" },
                ].map(({ href, icon: Icon, label }) => (
                  <Link
                    key={href}
                    href={href}
                    className="group flex items-center gap-3 rounded-lg border border-transparent px-3 py-2.5 text-sm font-semibold text-muted-foreground transition-all hover:border-border/50 hover:bg-muted/40 hover:text-foreground"
                  >
                    <Icon className="size-4 text-secondary/60 transition-colors group-hover:text-secondary" />
                    {label}
                    <ArrowRight className="ml-auto size-3.5 translate-x-0 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-40" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border/50 bg-card">
              <div className="flex items-start justify-between gap-4 border-b border-border/50 px-5 py-4">
                <div>
                  <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-muted-foreground/60">
                    Latest Changelog
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    What changed most recently
                  </p>
                </div>
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border/20 bg-secondary/10 text-secondary">
                  <FileText className="size-4" />
                </div>
              </div>

              <div className="p-4">
                <div className="flex flex-col gap-3 rounded-xl border border-border/50 bg-muted/20 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[8px] font-semibold uppercase tracking-[0.16em] text-muted-foreground/50">
                        Version
                      </p>
                      <p className="mt-1 font-mono text-xl font-bold text-secondary">
                        {latestChangelog?.version ?? "—"}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground/50 mt-1">
                      <CalendarDays className="size-3.5" />
                      {latestChangelog
                        ? latestChangelog.createdAt.toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })
                        : "—"}
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] text-muted-foreground">
                      {latestChangelog
                        ? "Full notes on the changelogs page."
                        : "No entries yet."}
                    </p>
                    <Button asChild size="sm" variant="outline" className="shrink-0">
                      <Link href="/dashboard/changelogs">
                        View all
                        <ArrowRight className="size-3.5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
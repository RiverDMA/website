import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/seperator"
import ReactMarkdown from "react-markdown"

export const dynamic = "force-dynamic"

const mockChangelogs = [
  {
    id: "cl-1",
    version: "v2.4.1",
    createdAt: new Date("2025-03-10"),
    body: `## Bug Fixes
- Fixed memory leak in the DMA read loop
- Resolved crash on certain AMD GPUs

## Improvements
- Improved stability on Windows 11 24H2
- Reduced CPU usage by ~12% during idle`,
  },
  {
    id: "cl-2",
    version: "v2.4.0",
    createdAt: new Date("2025-02-20"),
    body: `## New Features
- Added **Community Configs** — share and import configs from other users
- New profile avatar system with Dicebear presets

## Bug Fixes
- Fixed license validation edge case
- Corrected sidebar active state on nested routes`,
  },
  {
    id: "cl-3",
    version: "v2.3.5",
    createdAt: new Date("2025-01-15"),
    body: `## Hotfix
- Critical fix for loader crash on fresh installs
- Patched HWID binding issue for users with multiple drives`,
  },
  {
    id: "cl-4",
    version: "v2.3.0",
    createdAt: new Date("2024-12-01"),
    body: `## New Features
- Introduced license expiry notifications
- Added \`changelog\` section to dashboard

## Changes
- Migrated backend to new database provider
- Improved download CDN speeds for EU users`,
  },
]

export default async function ChangelogsPage() {
  const changelogs = mockChangelogs

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="sticky top-0 z-10 flex items-center gap-3 border-b border-border/50 bg-background/90 py-1 backdrop-blur-md">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="h-4" />
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground/60">
          Changelogs
        </span>
      </div>

      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold">Changelogs</h1>
        <p className="text-sm text-muted-foreground">
          All River DMA updates and releases.
        </p>
      </div>

      {changelogs.length === 0 ? (
        <div className="flex h-40 items-center justify-center rounded-lg border border-dashed border-border text-sm text-muted-foreground">
          No changelogs yet.
        </div>
      ) : (
        <div className="relative flex flex-col gap-0">
          <div className="absolute left-22 top-0 h-full w-px bg-border/60" />
          {changelogs.map((entry) => (
            <div key={entry.id} className="relative flex gap-6 pb-10 last:pb-0">
              <div className="w-20 shrink-0 pt-0.5 text-right">
                <span className="inline-block rounded-full bg-secondary/15 px-2.5 py-0.5 text-xs font-mono font-semibold text-secondary ring-1 ring-secondary/30">
                  {entry.version}
                </span>
              </div>
              <div className="relative flex flex-col gap-3 flex-1 min-w-0">
                <time className="text-xs text-muted-foreground">
                  {entry.createdAt.toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                <div className="prose prose-sm prose-invert max-w-none rounded-lg border border-border/50 bg-card/40 pl-4 pr-5 py-4 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 [&_code]:rounded [&_code]:bg-secondary/10 [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-secondary [&_h1]:text-base [&_h2]:text-sm [&_h3]:text-sm [&_li]:text-sm [&_p]:text-sm [&_p]:leading-relaxed [&_ul]:my-2 [&_ol]:my-2 [&_li]:my-0.5 [&_h1]:font-semibold [&_h2]:font-semibold [&_h3]:font-semibold [&_strong]:text-foreground">
                  <ReactMarkdown>{entry.body}</ReactMarkdown>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
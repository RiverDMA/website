import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/seperator"
import { KeyRound, Monitor } from "lucide-react"

export const dynamic = "force-dynamic"

const mockLicenses = [
  {
    id: "lic-1",
    key: "RIVER-1234-ABCD-5678",
    createdAt: new Date("2025-01-15"),
    expiresAt: null as Date | null,
    hwid: "PC-A1B2C3D4",
  },
  {
    id: "lic-2",
    key: "RIVER-5678-EFGH-9012",
    createdAt: new Date("2024-06-01"),
    expiresAt: new Date("2025-06-01"),
    hwid: null as string | null,
  },
  {
    id: "lic-3",
    key: "RIVER-EXPIRED-0000",
    createdAt: new Date("2023-03-10"),
    expiresAt: new Date("2024-03-10"),
    hwid: null as string | null,
  },
]

export default async function LicensesPage() {
  const licenses = mockLicenses
  const now = new Date()

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="sticky top-0 z-10 flex items-center gap-3 bg-background/90 px-2 backdrop-blur-md">
        <SidebarTrigger className="-ml-1 text-muted-foreground" />
        <Separator orientation="vertical" className="h-4 mt-2" />
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground/60">
          Licenses
        </span>
      </div>

      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold">My Licenses</h1>
        <p className="text-sm text-muted-foreground">
          Your active River DMA license keys.
        </p>
      </div>

      {licenses.length === 0 ? (
        <div className="flex h-40 items-center justify-center rounded-lg border border-dashed border-border text-sm text-muted-foreground">
          No licenses found.
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {licenses.map((lic) => {
            const expired = lic.expiresAt ? lic.expiresAt < now : false

            return (
              <div
                key={lic.id}
                className="flex flex-col gap-3 rounded-lg border border-border/50 bg-card/40 px-4 py-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <KeyRound className="size-3.5 shrink-0 text-muted-foreground" />
                    <span className="font-mono text-sm font-semibold">
                      {lic.key}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {expired ? (
                      <span className="rounded-full bg-destructive/15 px-2 py-0.5 text-[10px] font-semibold text-destructive ring-1 ring-destructive/30">
                        expired
                      </span>
                    ) : (
                      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-400 ring-1 ring-emerald-500/30">
                        active
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  <span>
                    Issued{" "}
                    {lic.createdAt.toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                  {lic.expiresAt && (
                    <span>
                      {expired ? "Expired" : "Expires"}{" "}
                      {lic.expiresAt.toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  )}
                  {lic.hwid && (
                    <span className="flex items-center gap-1">
                      <Monitor className="size-3 shrink-0" />
                      {lic.hwid}
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
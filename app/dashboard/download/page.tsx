import { Download, Lock, Package, Waves } from "lucide-react"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/seperator"

export const dynamic = "force-dynamic"

const mockDownload = {
  id: "dl-1",
  version: "v2.4.1",
  cdnUrl: "/rivershit/riverdma-v2.4.1.zip",
  createdAt: new Date("2025-03-10"),
} as {
  id: string
  version: string
  cdnUrl: string
  createdAt: Date
} | null

const mockLicense = {
  id: "lic-1",
  key: "RIVER-1234-ABCD-5678",
  expiresAt: null as Date | null,
} as {
  id: string
  key: string
  expiresAt: Date | null
} | null



export default async function DownloadPage() {
  const download = mockDownload
  const license = mockLicense

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="sticky top-0 z-10 flex items-center gap-3 bg-background/90 px-2 backdrop-blur-md">
        <SidebarTrigger className="-ml-1 text-muted-foreground" />
        <Separator orientation="vertical" className="h-4 mt-2" />
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground/60">
          Download
        </span>
      </div>

      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold">Download</h1>
        <p className="text-sm text-muted-foreground">
          Get the latest version of River DMA.
        </p>
      </div>

      {!download ? (
        <div className="flex h-40 items-center justify-center rounded-lg border border-dashed border-border text-sm text-muted-foreground">
          No release available yet.
        </div>
      ) : !license ? (
        <div className="flex flex-col items-center justify-center gap-4 rounded-lg border border-dashed border-border py-16">
          <div className="flex size-12 items-center justify-center rounded-full bg-muted">
            <Lock className="size-5 text-muted-foreground" />
          </div>
          <div className="flex flex-col items-center gap-1 text-center">
            <p className="text-sm font-medium">No active license</p>
            <p className="text-xs text-muted-foreground">
              You need a valid license to download River DMA.
            </p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4 rounded-lg border border-border/50 bg-card/40 p-6">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-md bg-secondary/15 ring-1 ring-secondary/30">
              <Waves className="size-5 text-secondary" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold">RiverDMA Loader</span>
              <span className="font-mono text-xs text-muted-foreground">
                {download.version}
              </span>
            </div>
            <span className="ml-auto inline-flex items-center rounded-full bg-secondary/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-secondary ring-1 ring-secondary/30">
              {download.version}
            </span>
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-medium">Latest release</span>
              <span className="text-xs text-muted-foreground">
                Released{" "}
                {download.createdAt.toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>
            <a
              href={download.cdnUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground shadow-sm transition-opacity hover:opacity-90"
            >
              <Download className="size-4" />
              Download
            </a>
          </div>
        </div>
      )}
    </div>
  )
}
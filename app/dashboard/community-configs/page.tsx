"use client"

import { useCallback, useEffect, useState } from "react"
import {
  Search,
  Loader2,
  Copy,
  Check,
  Settings,
  User,
  Clock,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/seperator"

interface CommunityConfig {
  id: string
  shareCode: string
  name: string
  description: string
  createdAt: string
  user: { name: string; image: string | null }
}

interface CommunityResponse {
  configs: CommunityConfig[]
  total: number
  page: number
  totalPages: number
}

const MOCK_CONFIGS: CommunityConfig[] = [
  {
    id: "cfg-1",
    shareCode: "RIVER-A1B2",
    name: "Tarkov Optimized",
    description: "High performance config for Escape from Tarkov. Tuned for minimal latency.",
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    user: { name: "xX_SnipeR_Xx", image: null },
  },
  {
    id: "cfg-5",
    shareCode: "RIVER-I9J0",
    name: "Low Spec Mode",
    description: "For older hardware. Reduces overhead significantly.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
    user: { name: "BudgetBuilds", image: null },
  },
  {
    id: "cfg-6",
    shareCode: "RIVER-K1L2",
    name: "CS2 Tournament",
    description: "Used in competitive CS2. Ultra low latency setup.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 96).toISOString(), 
    user: { name: "ESports_Fan", image: null },
  },
]

const PAGE_SIZE = 4

function getMockResponse(
  search: string,
  sort: "newest" | "oldest",
  page: number,
): CommunityResponse {
  let filtered = MOCK_CONFIGS.filter(
    (c) =>
      !search ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase()),
  )

  filtered = [...filtered].sort((a, b) => {
    const diff = new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    return sort === "newest" ? diff : -diff
  })

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const start = (page - 1) * PAGE_SIZE
  const configs = filtered.slice(start, start + PAGE_SIZE)

  return { configs, total, page, totalPages }
}

function CopyCodeButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      onClick={(e) => {
        e.stopPropagation()
        navigator.clipboard.writeText(code)
        setCopied(true)
        setTimeout(() => setCopied(false), 1500)
      }}
      className="flex items-center gap-1.5 rounded-lg border border-border/50 bg-muted/30 px-2.5 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
      title="Copy share code"
    >
      {copied ? <Check className="size-3 text-emerald-400" /> : <Copy className="size-3" />}
      {code}
    </button>
  )
}

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return "just now"
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 30) return `${days}d ago`
  const months = Math.floor(days / 30)
  return `${months}mo ago`
}

export default function CommunityConfigsPage() {
  const [data, setData] = useState<CommunityResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [debouncedSearch, setDebouncedSearch] = useState("")
  const [sort, setSort] = useState<"newest" | "oldest">("newest")
  const [page, setPage] = useState(1)

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(search)
      setPage(1)
    }, 300)
    return () => clearTimeout(t)
  }, [search])

  const fetchConfigs = useCallback(async () => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 200))
    setData(getMockResponse(debouncedSearch, sort, page))
    setLoading(false)
  }, [debouncedSearch, sort, page])

  useEffect(() => {
    fetchConfigs()
  }, [fetchConfigs])

  const configs = data?.configs ?? []

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="h-4" />
        <span className="text-sm text-muted-foreground">Dashboard</span>
        <span className="text-sm text-muted-foreground">/</span>
        <span className="text-sm text-muted-foreground">Community Configs</span>
      </div>

      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold">Community Configs</h1>
        <p className="text-sm text-muted-foreground">
          Browse configs shared by other users. Copy the share code and import it in the DMA Config page.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search configs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-9 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
          />
        </div>
        <Button
          variant="outline"
          size="sm"
          className="gap-1.5"
          onClick={() => {
            setSort((prev) => (prev === "newest" ? "oldest" : "newest"))
            setPage(1)
          }}
        >
          <ArrowUpDown className="size-3.5" />
          {sort === "newest" ? "Newest first" : "Oldest first"}
        </Button>
      </div>

      {loading && configs.length === 0 ? (
        <div className="flex h-48 items-center justify-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" />
          Loading configs...
        </div>
      ) : configs.length === 0 ? (
        <div className="flex h-32 items-center justify-center rounded-xl border border-dashed border-border text-sm text-muted-foreground">
          {debouncedSearch ? "No configs match your search." : "No community configs shared yet."}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {configs.map((config) => (
              <div
                key={config.id}
                className="flex flex-col gap-3 rounded-xl border border-border/50 bg-card/40 p-4 transition-colors hover:bg-card/60"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <h3 className="text-sm font-semibold truncate">{config.name}</h3>
                    {config.description && (
                      <p className="text-xs text-muted-foreground line-clamp-2">{config.description}</p>
                    )}
                  </div>
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                    <Settings className="size-4" />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <User className="size-3" />
                    {config.user.name}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="size-3" />
                    {timeAgo(config.createdAt)}
                  </span>
                </div>

                <div className="mt-auto pt-1">
                  <CopyCodeButton code={config.shareCode} />
                </div>
              </div>
            ))}
          </div>

          {data && data.totalPages > 1 && (
            <div className="flex items-center justify-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
              >
                <ChevronLeft className="size-4" />
              </Button>
              <span className="text-sm text-muted-foreground">
                Page {data.page} of {data.totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={page >= data.totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
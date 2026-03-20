"use client"

import { useActionState, useRef, useState } from "react"
import Image from "next/image"
import { Upload, X } from "lucide-react"
import { updateAvatar } from "@/lib/user/actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const PRESET_SEEDS = [
  "alpha",
  "bravo",
  "charlie",
  "delta",
  "echo",
  "foxtrot",
  "golf",
  "hotel",
]

function dicebearUrl(seed: string) {
  return `https://api.dicebear.com/9.x/thumbs/svg?seed=${encodeURIComponent(seed)}`
}

interface Props {
  currentImage: string | null
  userEmail: string
}

type Tab = "upload" | "dicebear"

export function ProfileAvatarForm({ currentImage, userEmail }: Props) {
  const [tab, setTab] = useState<Tab>("upload")

  const [uploadFile, setUploadFile] = useState<File | null>(null)
  const [uploadPreview, setUploadPreview] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const [uploadSuccess, setUploadSuccess] = useState(false)
  const [dragging, setDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [customSeed, setCustomSeed] = useState("")
  const [previewSeed, setPreviewSeed] = useState<string | null>(null)
  const [dicebearState, dicebearAction, dicebearPending] = useActionState(
    updateAvatar,
    { error: null, success: false },
  )

  const activeSeed = previewSeed ?? (customSeed || userEmail)

  function handleFile(file: File) {
    setUploadFile(file)
    setUploadError(null)
    setUploadSuccess(false)
    const reader = new FileReader()
    reader.onload = (e) => setUploadPreview(e.target?.result as string)
    reader.readAsDataURL(file)
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  async function handleUpload() {
    if (!uploadFile) return
    setUploading(true)
    setUploadError(null)
    setUploadSuccess(false)

    const body = new FormData()
    body.append("file", uploadFile)

    const res = await fetch("/api/upload/avatar", { method: "POST", body })
    const data = (await res.json()) as { url?: string; error?: string }

    setUploading(false)
    if (!res.ok || data.error) {
      setUploadError(data.error ?? "Upload failed")
    } else {
      setUploadSuccess(true)
      setUploadFile(null)
      setUploadPreview(null)
    }
  }

  return (
    <div className="flex flex-col gap-6 max-w-xl">
      <div className="flex items-center gap-4">
        {currentImage ? (
          <Image
            src={currentImage}
            alt="Current avatar"
            width={72}
            height={72}
            className="rounded-xl border border-border shrink-0"
            unoptimized
          />
        ) : (
          <div className="size-18 rounded-xl bg-muted shrink-0" />
        )}
        <div className="flex flex-col gap-0.5">
          <span className="text-sm font-medium">Current avatar</span>
          <span className="text-xs text-muted-foreground">
            Changes apply immediately after saving
          </span>
        </div>
      </div>

      <div className="flex gap-2 border-b border-border">
        {(["upload", "dicebear"] as Tab[]).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`pb-2 text-sm font-medium capitalize transition-colors border-b-2 -mb-px ${
              tab === t
                ? "border-secondary text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {t === "upload" ? "Upload image" : "Premade avatars"}
          </button>
        ))}
      </div>

      {tab === "upload" && (
        <div className="flex flex-col gap-4">
          <div
            onDragOver={(e) => {
              e.preventDefault()
              setDragging(true)
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`relative flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed cursor-pointer p-8 transition-colors ${
              dragging
                ? "border-secondary bg-secondary/5"
                : "border-border hover:border-secondary/50 hover:bg-muted/50"
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0]
                if (f) handleFile(f)
              }}
            />
            <Upload className="size-6 text-muted-foreground" />
            <div className="flex flex-col items-center gap-1 text-center">
              <span className="text-sm font-medium">
                Drop an image or click to browse
              </span>
              <span className="text-xs text-muted-foreground">
                JPEG, PNG, WebP, GIF — max 5 MB
              </span>
            </div>
          </div>

          {uploadPreview && uploadFile && (
            <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/30 p-3">
              <Image
                src={uploadPreview}
                alt="Preview"
                width={48}
                height={48}
                className="rounded-lg object-cover size-12 shrink-0"
                unoptimized
              />
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="truncate text-sm font-medium">
                  {uploadFile.name}
                </span>
                <span className="text-xs text-muted-foreground">
                  {(uploadFile.size / 1024).toFixed(0)} KB
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setUploadFile(null)
                  setUploadPreview(null)
                  if (fileInputRef.current) fileInputRef.current.value = ""
                }}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="size-4" />
              </button>
            </div>
          )}

          {uploadError && (
            <p className="text-sm text-destructive">{uploadError}</p>
          )}
          {uploadSuccess && (
            <p className="text-sm text-green-500">Avatar updated!</p>
          )}

          <Button
            type="button"
            disabled={!uploadFile || uploading}
            onClick={handleUpload}
            className="w-fit"
          >
            {uploading ? "Uploading..." : "Upload & save"}
          </Button>
        </div>
      )}

      {tab === "dicebear" && (
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <span className="text-sm font-medium">Presets</span>
            <div className="grid grid-cols-8 gap-2">
              {PRESET_SEEDS.map((seed) => (
                <button
                  key={seed}
                  type="button"
                  onClick={() => {
                    setPreviewSeed(seed)
                    setCustomSeed("")
                  }}
                  className={`rounded-xl border-2 p-1 transition-colors ${
                    previewSeed === seed
                      ? "border-secondary"
                      : "border-transparent hover:border-border"
                  }`}
                >
                  <Image
                    src={dicebearUrl(seed)}
                    alt={seed}
                    width={48}
                    height={48}
                    className="rounded-lg"
                    unoptimized
                  />
                </button>
              ))}
            </div>
          </div>

          <form action={dicebearAction} className="flex flex-col gap-3">
            <Button type="submit" disabled={dicebearPending} className="w-fit">
              {dicebearPending ? "Saving..." : "Save avatar"}
            </Button>
          </form>
        </div>
      )}
    </div>
  )
}

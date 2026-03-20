"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { CheckCircle2 } from "lucide-react"
import Image from "next/image"

export default function EmailVerifiedPage() {
  const router = useRouter()
  const [countdown, setCountdown] = useState(3)

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          router.push("/dashboard")
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [router])

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center gap-3">
          <div className="flex items-center gap-2.5">
            <Image
              src="/riverdma-dashboard.png"
              alt="River DMA"
              width={80}
              height={82}
            />
          </div>
        </div>

        <div className="flex flex-col items-center text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-green-500/10 mb-5">
            <CheckCircle2 className="size-7 text-green-500" />
          </div>
          <h1 className="text-lg font-semibold text-foreground mb-2">Email verified!</h1>
          <p className="text-sm text-muted-foreground mb-6">
            Your account is now active. Redirecting to dashboard in {countdown}...
          </p>
          <button
            onClick={() => router.push("/dashboard")}
            className="rounded-md bg-secondary px-6 py-2.5 text-sm font-semibold text-secondary-foreground transition-opacity hover:opacity-90"
          >
            Go to dashboard
          </button>
        </div>
      </div>
    </main>
  )
}

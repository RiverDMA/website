"use client"

import { useState, Suspense } from "react"
import Link from "next/link"
import { useSearchParams, useRouter } from "next/navigation"
import { Loader2, Mail, CheckCircle2 } from "lucide-react"
import { sendVerificationEmail, useSession } from "@/lib/auth-client"
import Image from "next/image"

function VerifyEmailContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { data: session, isPending } = useSession()
  const emailFromQuery = searchParams.get("email") ?? ""
  const email = session?.user?.email ?? emailFromQuery
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState("")

  if (!isPending && !session && !emailFromQuery) {
    router.replace("/register")
    return null
  }

  if (!isPending && session?.user?.emailVerified) {
    router.replace("/dashboard")
    return null
  }

  async function handleResend(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setError("")
    setLoading(true)

    const { error } = await sendVerificationEmail({ email })

    if (error) {
      setError(error.message ?? "Failed to send verification email")
      setLoading(false)
      return
    }

    setSent(true)
    setLoading(false)
  }

  if (isPending) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-4">
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </main>
    )
  }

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
          <div className="flex size-12 items-center justify-center rounded-full bg-secondary/10 mb-4">
            <Mail className="size-6 text-secondary" />
          </div>
          <h1 className="text-lg font-semibold text-foreground mb-2">Check your email</h1>
          <p className="text-sm text-muted-foreground mb-6">
            We sent a verification link to{" "}
            <strong className="text-foreground">{email}</strong>
            . Click the link to verify your account.
          </p>

          {sent ? (
            <div className="flex items-center gap-2 text-sm text-green-500 mb-4">
              <CheckCircle2 className="size-4" />
              Verification email sent!
            </div>
          ) : (
            <form onSubmit={handleResend} className="w-full space-y-4">
              {error && (
                <p className="text-sm text-destructive">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-secondary px-4 py-2.5 text-sm font-semibold text-secondary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {loading && <Loader2 className="size-4 animate-spin" />}
                Resend verification email
              </button>
            </form>
          )}
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already verified?{" "}
          <Link href="/login" className="text-secondary hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  )
}

export default function VerifyEmailPage() {
  return (
    <Suspense>
      <VerifyEmailContent />
    </Suspense>
  )
}

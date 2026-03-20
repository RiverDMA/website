"use server"
import { revalidatePath } from "next/cache"

// ── Mock Data ─────────────────────────────────────────────
const mockSession = {
  user: {
    id: "mock-user-id",
    email: "max.mustermann@example.com",
    name: "Max Mustermann",
  },
}

const mockLicenses: Record<string, {
  id: string
  key: string
  userId: string | null
  expiresAt: Date | null
}> = {
  "RIVER-1234-ABCD": { id: "lic-1", key: "RIVER-1234-ABCD", userId: null, expiresAt: null },
  "RIVER-5678-EFGH": { id: "lic-2", key: "RIVER-5678-EFGH", userId: "mock-user-id", expiresAt: null },
  "RIVER-EXPIRED":   { id: "lic-3", key: "RIVER-EXPIRED",   userId: null, expiresAt: new Date("2020-01-01") },
}

const mockUsers: Record<string, { image: string }> = {
  "mock-user-id": { image: "" },
}
// ─────────────────────────────────────────────────────────

function requireSession() {
  return mockSession
}

export async function updateAvatar(
  _: unknown,
  formData: FormData,
): Promise<{ error: string | null; success: boolean }> {
  const session = requireSession()
  const seed = (formData.get("seed") as string)?.trim()
  if (!seed) return { error: "Seed is required.", success: false }

  const image = `https://api.dicebear.com/9.x/thumbs/svg?seed=${encodeURIComponent(seed)}`
  mockUsers[session.user.id].image = image
  console.log("[mock] Avatar updated:", image)

  revalidatePath("/dashboard/profile")
  return { error: null, success: true }
}

export async function redeemLicense(
  _: unknown,
  formData: FormData,
): Promise<{ error: string | null; success: boolean }> {
  const session = requireSession()
  const key = (formData.get("key") as string | null)?.trim()

  if (!key) return { error: "License key is required.", success: false }

  const license = mockLicenses[key]

  if (!license) return { error: "Invalid license key.", success: false }

  if (license.userId && license.userId !== session.user.id)
    return { error: "This license key is already in use.", success: false }

  if (license.expiresAt && license.expiresAt < new Date())
    return { error: "This license key has expired.", success: false }

  mockLicenses[key].userId = session.user.id
  console.log("[mock] License redeemed:", key)

  revalidatePath("/dashboard/licenses")
  return { error: null, success: true }
}
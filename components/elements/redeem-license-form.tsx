"use client"

import { useActionState, useRef } from "react"
import { Key } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { redeemLicense } from "@/lib/user/actions"
import {
  SidebarMenuButton,
} from "@/components/ui/sidebar"

const initialState = { error: null as string | null, success: false }

export function RedeemLicenseForm() {
  const [state, action, pending] = useActionState(redeemLicense, initialState)
  const formRef = useRef<HTMLFormElement>(null)

  return (
    <Dialog>
      <DialogTrigger asChild>
        <SidebarMenuButton className="text-muted-foreground hover:text-foreground" isActive={false}>
          <Key className="size-4" />
          <span>Redeem Key</span>
        </SidebarMenuButton>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Redeem License Key</DialogTitle>
          <DialogDescription>
            Enter a license key you received to add it to your account.
          </DialogDescription>
        </DialogHeader>
        <form
          ref={formRef}
          action={async (formData) => {
            const result = await action(formData)
            if (!(result as { error?: string } | undefined)?.error) formRef.current?.reset()
          }}
          className="flex flex-col gap-3"
        >
          <div className="flex flex-col gap-2">
            <label
              className="text-xs text-muted-foreground"
              htmlFor="redeem-key"
            >
              License key
            </label>
            <Input
              id="redeem-key"
              name="key"
              type="text"
              placeholder="XXXX-XXXX-XXXX-XXXX"
              className="h-9 text-sm"
            />
          </div>
          {state.error && (
            <p className="text-xs text-destructive">{state.error}</p>
          )}
          <DialogFooter>
            <Button
              type="submit"
              disabled={pending}
              className="px-4 py-2 text-sm font-semibold"
            >
              {pending ? "Redeeming…" : "Redeem"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}


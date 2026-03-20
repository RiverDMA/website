import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/seperator"
import { ProfileAvatarForm } from "./profile-avatar-form"

const mockSession = {
  user: {
    id: "mock-user-id",
    name: "Max Mustermann",
    email: "max.mustermann@example.com",
    image: null as string | null,
  },
}

export default async function ProfilePage() {
  const session = mockSession

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="h-4" />
        <span className="text-sm text-muted-foreground">Profile</span>
      </div>
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold">Profile</h1>
        <p className="text-sm text-muted-foreground">Manage your avatar</p>
      </div>
      <ProfileAvatarForm
        currentImage={session.user.image ?? null}
        userEmail={session.user.email}
      />
    </div>
  )
}
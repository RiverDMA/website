"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname, useRouter } from "next/navigation"
import {
  Download,
  FileText,
  Key,
  LayoutDashboard,
  List,
  LogOut,
  Settings2,
  User,
  ChevronRight,
  Users,
} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { signOut, useSession } from "@/lib/auth-client"
import { RedeemLicenseForm } from "@/components/elements/redeem-license-form"

const navItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Download",
    href: "/dashboard/download",
    icon: Download,
  },
  {
    title: "My Licenses",
    href: "/dashboard/licenses",
    icon: List,
  },
  {
    title: "Redeem Key",
    href: "/dashboard/redeem",
    icon: Key,
  },
  {
    title: "DMA Config",
    href: "/dashboard/config",
    icon: Settings2,
  },
  {
    title: "Community Configs",
    href: "/dashboard/community-configs",
    icon: Users,
  }
]



export function AppSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const shouldHideSidebar = pathname.startsWith("/dashboard/config/")
  const { data: session } = useSession()

  if (shouldHideSidebar) return null

  async function handleSignOut() {
    await signOut()
    router.push("/login")
    router.refresh()
  }

  const initials = session?.user?.name
    ? session.user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "?"

  return (
    <Sidebar>
      <SidebarHeader className="relative border-b border-border/50 px-5 py-5">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/riverdma-dashboard.png"
            alt="River DMA"
            width={80}
            height={82}
          />
        </Link>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-secondary/40 to-transparent" />
      </SidebarHeader>

      <SidebarContent className="px-2 pt-2">
        <SidebarGroup>
          <SidebarGroupLabel className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground/50">
            Dashboard
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5">
              {navItems.map((item) => {
                const isActive = pathname === item.href 

                if (item.href === "/dashboard/redeem") {
                  return (
                    <SidebarMenuItem key={item.href}>
                      <RedeemLicenseForm />
                    </SidebarMenuItem>
                  )
                }

                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      className={
                        isActive
                          ? "relative bg-secondary/10 text-secondary duration-300 hover:bg-secondary/15 hover:text-secondary"
                          : "text-muted-foreground hover:text-foreground"
                      }
                    >
                      <Link href={item.href}>
                        {isActive && (
                          <span className="absolute inset-y-1 left-0 w-[3px] rounded-full bg-secondary" />
                        )}
                        <item.icon className={`size-4 ${isActive ? "text-secondary" : ""}`} />
                        <span className="font-medium">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-auto">
          <SidebarGroupLabel className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground/50">
            Info
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === "/dashboard/changelogs"}
                  className={
                    pathname === "/dashboard/changelogs"
                      ? "relative bg-secondary/10 text-secondary hover:bg-secondary/15 hover:text-secondary"
                      : "text-muted-foreground hover:text-foreground"
                  }
                >
                  <Link href="/dashboard/changelogs">
                    {pathname === "/dashboard/changelogs" && (
                      <span className="absolute inset-y-1 left-0 w-[3px] rounded-full bg-secondary" />
                    )}
                    <FileText className={`size-4 ${pathname === "/dashboard/changelogs" ? "text-secondary" : ""}`} />
                    <span className="font-medium">Changelogs</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-0">
        <div className="relative border-t border-border/50 p-3">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-secondary/40 to-transparent" />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left transition-all hover:bg-sidebar-accent group">
                <Avatar className="size-9 rounded-lg ring-1 ring-border/50">
                  {session?.user?.image && (
                    <AvatarImage
                      src={session.user.image}
                      alt={session.user.name ?? ""}
                    />
                  )}
                  <AvatarFallback className="rounded-lg bg-secondary/15 text-xs font-bold text-secondary">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-sm font-semibold leading-tight">
                    {session?.user?.name ?? "—"}
                  </span>
                  <span className="truncate text-xs text-muted-foreground/70 leading-tight">
                    {session?.user?.email ?? ""}
                  </span>
                </div>
                <ChevronRight className="size-4 text-muted-foreground/40 transition-transform group-hover:translate-x-0.5" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top" align="end" className="w-52">
              <DropdownMenuItem asChild>
                <Link href="/dashboard/profile">
                  <User className="size-4" />
                  Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={handleSignOut}
                className="text-destructive focus:text-destructive"
              >
                <LogOut className="size-4" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}

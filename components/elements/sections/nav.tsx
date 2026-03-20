"use client"

import { ChevronRight, Waves } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function Nav() {

    const { data: session } = useSession()
    const router = useRouter()
    return (
        <nav className="fixed top-0 left-0 right-0 z-50">
            <div className="relative backdrop-blur-md z-10 flex items-center justify-between px-6 py-5 md:px-12 lg:px-20">
                <Link href="/#">
                    <div className="flex items-center gap-2.5">
                        <Image
                            src="/logo-height.png"
                            alt="River DMA"
                            width={82}
                            height={82}
                        />
                    </div>
                </Link>
                <div className="hidden items-center gap-8 md:flex">
                    <a
                        href="/verified-resellers"
                        className="text-sm text-muted-foreground transition-colors hover:text-cyan"
                    >
                        Verified Resellers
                    </a>
                    <a
                        href="/reviews"
                        className="text-sm text-muted-foreground transition-colors hover:text-cyan"
                    >
                        Reviews
                    </a>
                    <a
                        href="#pricing"
                        className="text-sm text-muted-foreground transition-colors hover:text-cyan"
                    >
                        Pricing
                    </a>
                </div>
                {session ? (
                    <Link href="/dashboard">
                        <Button size="sm">
                            Dashboard
                            <ChevronRight className="size-3.5" />
                        </Button>
                    </Link>
                ) : (
                    <Link href="/login">
                        <Button size="sm">
                            Login
                        </Button>
                    </Link>
                )}
            </div>
        </nav>
    );
}
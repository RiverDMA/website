import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="relative z-10 border-t px-6 py-10 md:px-12 lg:px-20">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
                <div className="flex items-center gap-2">
                    <Image
                        src="/logo-height.png"
                        alt="River DMA"
                        width={82}
                        height={82}
                    />
                </div>
                <div className="flex flex-col items-center gap-2 md:items-end">
                    <div className="flex items-center gap-4">
                        <Link href="/terms" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                            Terms of Service
                        </Link>
                        <Link href="/privacy" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                            Privacy Policy
                        </Link>
                    </div>
                    <p className="text-xs text-muted-foreground">
                        &copy; {new Date().getFullYear()} River DMA. For educational purposes only.
                    </p>
                </div>
            </div>
        </footer>
    );
}
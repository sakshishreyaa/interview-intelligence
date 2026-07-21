import Link from "next/link";
import { BrainCircuit } from "lucide-react";
import { mainNav, siteConfig } from "@/lib/site";
import { ModeToggle } from "@/components/mode-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <Link href="/" className="mr-6 flex items-center gap-2 font-semibold">
          <BrainCircuit className="h-5 w-5" aria-hidden />
          <span>{siteConfig.name}</span>
        </Link>
        <nav className="flex flex-1 items-center gap-4 overflow-x-auto text-sm md:gap-6">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.title}
            </Link>
          ))}
        </nav>
        <ModeToggle />
      </div>
    </header>
  );
}

import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t py-8">
      <div className="container flex flex-col items-center justify-between gap-2 text-sm text-muted-foreground md:flex-row">
        <p>
          {siteConfig.name} — {siteConfig.tagline}
        </p>
        <p>Built as a static knowledge base. No accounts. No tracking.</p>
      </div>
    </footer>
  );
}

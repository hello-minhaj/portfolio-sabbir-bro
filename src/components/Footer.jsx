import { profile } from "@/data/portfolioData";

export function Footer() {
  return (
    <footer className="border-t border-border px-5 py-10 md:px-12">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-sans text-sm font-semibold text-foreground">{profile.name}</p>
          <p className="mt-1 text-xs text-muted-foreground">{profile.tagline}</p>
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="text-xs text-muted-foreground transition-colors hover:text-accent"
          >
            LinkedIn
          </a>
          <p className="text-xs text-subtle">© 2026 {profile.name}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

import { ExternalLink, GraduationCap } from "lucide-react";
import { profile } from "@/data/portfolioData";

export function ResearchProfile() {
  return (
    <div className="panel mt-6 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-4">
        <span className="inline-flex rounded-md border border-border p-2.5 text-accent">
          <GraduationCap className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h3 className="font-sans text-sm font-semibold text-foreground">Research Profile</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Publications and citations are listed on Google Scholar.
          </p>
        </div>
      </div>
      <a
        href={profile.scholar}
        target="_blank"
        rel="noreferrer noopener"
        className="inline-flex items-center gap-2 self-start rounded-md border border-accent/50 px-4 py-2.5 text-xs font-medium text-accent transition-colors hover:bg-accent/10 sm:self-auto"
      >
        Google Scholar
        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </div>
  );
}

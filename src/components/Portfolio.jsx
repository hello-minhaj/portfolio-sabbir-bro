import { Download, FileText } from "lucide-react";
import { Section } from "@/components/Section";
import { CV_URL, CV_FILENAME } from "@/data/portfolioData";
import { ResearchProfile } from "@/components/ResearchProfile";

export function Portfolio() {
  return (
    <Section id="portfolio" eyebrow="Profile" title="Download My CV">
      <div className="max-w-2xl">
        <span className="inline-flex rounded-md border border-border p-3 text-accent">
          <FileText className="h-6 w-6" aria-hidden="true" />
        </span>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Interested in working together? Download my complete CV to learn more about my education,
          experience, skills, courses, and professional background.
        </p>
        <a
          href={CV_URL}
          download={CV_FILENAME}
          className="mt-8 inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition-transform hover:-translate-y-0.5"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Download My CV
        </a>
      </div>
      <ResearchProfile />
    </Section>
  );
}

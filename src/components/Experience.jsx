import { Building2, CalendarDays, MapPin } from "lucide-react";
import { Section } from "@/components/Section";
import { experience } from "@/data/portfolioData";

export function Experience() {
  return (
    <Section id="experience" eyebrow="Career" title="Professional Experience">
      <ol className="relative space-y-8 border-l border-border pl-6 md:pl-10">
        {experience.map((job) => (
          <li key={job.role + job.org} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[1.85rem] top-2 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-background md:-left-[2.85rem]"
            />
            <div className="panel p-6">
              <h3 className="font-sans text-base font-semibold text-foreground sm:text-lg">
                {job.role}
              </h3>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {job.org}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {job.place}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {job.period}
                </span>
              </div>
              <ul className="mt-5 space-y-2.5">
                {job.points.map((point) => (
                  <li
                    key={point.slice(0, 30)}
                    className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                  >
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

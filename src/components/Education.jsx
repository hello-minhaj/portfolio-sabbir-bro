import { Section } from "@/components/Section";
import { education } from "@/data/portfolioData";

export function Education() {
  return (
    <Section id="education" eyebrow="Academic" title="Education">
      <ol className="space-y-9 border-l border-border pl-6">
        {education.map((item) => (
          <li key={item.degree} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[1.7rem] top-1.5 h-2 w-2 rounded-full bg-accent ring-4 ring-background"
            />
            <h3 className="font-sans text-base font-semibold text-foreground sm:text-lg">
              {item.degree}
            </h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{item.institution}</p>
            <p className="text-sm text-muted-foreground">{item.place}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-accent">{item.period}</p>

            {item.details.length > 0 ? (
              <dl className="mt-4 space-y-2">
                {item.details.map((detail) => (
                  <div key={detail.label} className="text-sm">
                    <dt className="inline text-[0.7rem] uppercase tracking-[0.16em] text-subtle">
                      {detail.label}:{" "}
                    </dt>
                    <dd className="inline leading-relaxed text-muted-foreground">
                      {detail.value}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </li>
        ))}
      </ol>
    </Section>
  );
}

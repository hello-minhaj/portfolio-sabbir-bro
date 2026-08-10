import { Section } from "@/components/Section";
import { about, skillAreas, courses } from "@/data/portfolioData";

function SubHeading({ children }) {
  return (
    <h3 className="font-sans text-lg font-semibold text-foreground sm:text-xl">{children}</h3>
  );
}

export function About() {
  return (
    <Section id="about" eyebrow="Profile" title="About Me">
      <div className="space-y-16">
        {/* Introduction */}
        <div className="max-w-3xl space-y-5">
          {about.paragraphs.map((p) => (
            <p
              key={p.slice(0, 24)}
              className="text-sm leading-relaxed text-muted-foreground sm:text-base"
            >
              {p}
            </p>
          ))}
        </div>

        {/* Expertise / Technical skills */}
        <div>
          <SubHeading>Expertise &amp; Technical Skills</SubHeading>
          <div className="mt-7 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {skillAreas.map((area) => (
              <div key={area.title} className="border-l border-border pl-4">
                <p className="font-sans text-sm font-medium text-foreground">{area.title}</p>
                <ul className="mt-2.5 flex flex-wrap gap-x-2 gap-y-1.5">
                  {area.items.map((item) => (
                    <li key={item} className="text-xs text-muted-foreground">
                      {item}
                      <span aria-hidden="true" className="ml-2 text-subtle last:hidden">
                        •
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Courses & Certificates */}
        <div>
          <SubHeading>Courses &amp; Certificates</SubHeading>
          <ol className="mt-7 space-y-7 border-l border-border pl-6">
            {courses.map((course) => (
              <li key={course.title} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[1.7rem] top-1.5 h-2 w-2 rounded-full bg-accent ring-4 ring-background"
                />
                <p className="font-sans text-sm font-semibold text-foreground">{course.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{course.org}</p>
                {course.date ? (
                  <p className="mt-1 text-xs uppercase tracking-[0.14em] text-accent">
                    {course.date}
                  </p>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}

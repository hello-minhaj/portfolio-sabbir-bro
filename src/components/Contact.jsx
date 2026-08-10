import { Mail, MapPin, Linkedin, ExternalLink } from "lucide-react";
import { Section } from "@/components/Section";
import { profile } from "@/data/portfolioData";

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's Connect"
      intro="For professional opportunities, academic collaboration, engineering projects, research, or other inquiries, feel free to get in touch."
    >
      <div className="mt-8 space-y-5">
        {/* Email */}
        <div className="flex items-start gap-4">
          <span className="inline-flex rounded-md border border-border p-2.5 text-accent">
            <Mail className="h-5 w-5" aria-hidden="true" />
          </span>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
              Email
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="mt-1.5 block break-words text-sm text-muted-foreground transition-colors hover:text-accent sm:text-base"
            >
              {profile.email}
            </a>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-start gap-4">
          <span className="inline-flex rounded-md border border-border p-2.5 text-accent">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </span>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
              Location
            </p>

            <p className="mt-1.5 text-sm text-muted-foreground sm:text-base">
              {profile.location}
            </p>
          </div>
        </div>

        {/* LinkedIn Profile */}
        <div className="panel mt-6 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <span className="inline-flex rounded-md border border-border p-2.5 text-accent">
              <Linkedin className="h-5 w-5" aria-hidden="true" />
            </span>

            <div>
              <h3 className="font-sans text-sm font-semibold text-foreground">
                LinkedIn Profile
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Connect with me professionally and explore my experience,
                research, and career background.
              </p>
            </div>
          </div>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 self-start rounded-md border border-accent/50 px-4 py-2.5 text-xs font-medium text-accent transition-colors hover:bg-accent/10 sm:self-auto"
          >
            View LinkedIn Profile
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </Section>
  );
}
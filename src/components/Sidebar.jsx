import { Linkedin, GraduationCap } from "lucide-react";
import { navItems, profile, socialLinks } from "@/data/portfolioData";

const socialIcons = {
  linkedin: Linkedin,
  scholar: GraduationCap,
};

export function Sidebar({ active }) {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[260px] flex-col border-r border-border bg-surface/70 px-6 py-10 backdrop-blur lg:flex">
      <div className="flex flex-col items-center text-center">
        <div className="mx-auto flex h-[144px] w-[144px] items-center justify-center rounded-full bg-background p-[3px] ring-1 ring-accent/80 shadow-[0_0_0_6px_rgba(0,0,0,0.35)]">
          <img
            src="/images/sabbir-profile.png"
            alt="Portrait of Md Sabbir Ahmed"
            width={144}
            height={144}
            className="h-full w-full rounded-full bg-white object-cover object-[50%_0%]"
          />
        </div>

        <p className="mt-5 font-sans text-lg font-semibold text-foreground">{profile.name}</p>
        <p className="mt-1 text-xs leading-relaxed text-subtle">
          Engineer • Lecturer • Researcher
        </p>
      </div>

      <nav aria-label="Main navigation" className="mt-10 flex-1">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                    isActive
                      ? "bg-accent/10 text-accent"
                      : "text-muted-foreground hover:bg-surface-2 hover:text-foreground"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-px transition-all ${isActive ? "w-5 bg-accent" : "w-2.5 bg-border"}`}
                  />
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-8 flex items-center gap-2 border-t border-border pt-6">
        {socialLinks.map((link) => {
          const Icon = socialIcons[link.id] ?? Linkedin;
          return (
            <a
              key={link.id}
              href={link.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${link.label} profile of ${profile.name}`}
              className="rounded-md border border-border p-2 text-muted-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </a>
          );
        })}
      </div>
    </aside>
  );
}

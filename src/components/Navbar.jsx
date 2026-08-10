import { useEffect, useState } from "react";
import { Menu, X, Linkedin } from "lucide-react";
import { navItems, profile } from "@/data/portfolioData";

export function Navbar({ active }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/90 backdrop-blur lg:hidden">
      <div className="flex items-center justify-between px-4 py-3">
        <a href="#home" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img
            src="/images/sabbir-profile.png"
            alt="Portrait of Md Sabbir Ahmed"
            width={40}
            height={40}
            className="h-9 w-9 rounded-full border border-accent/70 object-cover object-top"
          />
          <span className="font-sans text-sm font-semibold">{profile.name}</span>
        </a>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          className="rounded-md border border-border p-2 text-muted-foreground transition-colors hover:border-accent hover:text-accent"
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {open ? (
        <nav
          aria-label="Mobile navigation"
          className="max-h-[calc(100vh-3.5rem)] overflow-y-auto border-t border-border bg-surface px-4 py-4"
        >
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === item.id ? "true" : undefined}
                  className={`block rounded-md px-3 py-2.5 text-sm transition-colors ${
                    active === item.id
                      ? "bg-accent/10 text-accent"
                      : "text-muted-foreground hover:bg-surface-2 hover:text-foreground"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-4 flex items-center gap-2 border-t border-border px-3 pt-4 text-sm text-muted-foreground transition-colors hover:text-accent"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
          </a>
        </nav>
      ) : null}
    </header>
  );
}

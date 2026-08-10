import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, MapPin, Mail } from "lucide-react";
import { profile } from "@/data/portfolioData";
import heroBg from "@/assets/hero-bg.jpg";

function useTypedRoles(roles) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = roles[index % roles.length];
    let delay = deleting ? 45 : 85;
    if (!deleting && text === full) delay = 1600;
    if (deleting && text === "") delay = 250;

    const timer = window.setTimeout(() => {
      if (!deleting && text === full) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % roles.length);
      } else {
        setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, deleting, index, roles]);

  return text;
}

export function Hero() {
  const typed = useTypedRoles(profile.roles);

  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="relative flex min-h-screen items-center overflow-hidden px-5 py-24 md:px-12"
    >
      <img
        src={heroBg}
        alt=""
        aria-hidden="true"
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background/80"
      />

      <div className="relative mx-auto w-full max-w-5xl">
        <p className="eyebrow">Hello, I&apos;m</p>
        <h1
          id="home-heading"
          className="mt-4 text-4xl font-semibold leading-tight text-foreground sm:text-6xl lg:text-7xl"
        >
          {profile.name}
        </h1>

        <p
          className="mt-5 font-sans text-lg text-accent sm:text-2xl"
          aria-label={profile.roles.join(", ")}
        >
          <span aria-hidden="true">{typed}</span>
          <span aria-hidden="true" className="caret-blink ml-0.5 font-light">
            |
          </span>
        </p>

        <p className="mt-6 max-w-2xl text-sm text-muted-foreground sm:text-base">{profile.focus}</p>

        <p className="mt-4 flex items-center gap-2 text-sm text-subtle">
          <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
          Based in {profile.location}
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="#portfolio"
            className="group inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition-transform hover:-translate-y-0.5"
          >
            Hire Me
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-md border border-accent/50 px-5 py-3 text-sm font-medium text-accent transition-colors hover:bg-accent/10"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Contact Me
          </a>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-accent"
      >
        <ChevronDown className="scroll-bounce h-6 w-6" aria-hidden="true" />
      </a>
    </section>
  );
}

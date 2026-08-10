import { useReveal } from "@/hooks/useReveal";

export function Section({ id, eyebrow, title, description, children, className = "" }) {
  const [ref, visible] = useReveal();

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`section-shell ${className}`}>
      <div ref={ref} data-visible={visible} className="reveal mx-auto w-full max-w-6xl">
        <div className="max-w-2xl">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h2
            id={`${id}-heading`}
            className="mt-3 text-3xl font-semibold text-foreground sm:text-4xl"
          >
            {title}
          </h2>
          <div className="mt-4 h-px w-16 bg-accent" aria-hidden="true" />
          {description ? (
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {description}
            </p>
          ) : null}
        </div>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

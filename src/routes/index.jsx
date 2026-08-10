import { createFileRoute } from "@tanstack/react-router";
import { Sidebar } from "@/components/Sidebar";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Education } from "@/components/Education";
import { Portfolio } from "@/components/Portfolio";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { navItems } from "@/data/portfolioData";
import { useActiveSection } from "@/hooks/useActiveSection";

const TITLE = "Md Sabbir Ahmed | Electrical & Electronics Engineer";
const DESCRIPTION =
  "Professional portfolio of Md Sabbir Ahmed, an Electrical & Electronics Engineer, Lecturer, and Researcher specializing in power electronics, renewable energy, electronics, engineering simulation, and research.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const sectionIds = navItems.map((item) => item.id);

function Index() {
  const active = useActiveSection(sectionIds);

  return (
    <div className="min-h-screen bg-background">
      <Navbar active={active} />
      <Sidebar active={active} />
      <main className="pt-14 lg:pl-[260px] lg:pt-0">
        <Hero />
        <About />
        <Experience />
        <Education />
        <Portfolio />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}

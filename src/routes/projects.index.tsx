import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHeader } from "@/components/site/PageHeader";
import { ProjectCard } from "@/components/site/ProjectCard";
import { Reveal } from "@/components/site/Reveal";
import { projects } from "@/data/site";
import banner from "@/assets/IMG-20260716-WA0002.jpg";

const filters = ["All", "Apartment", "Villa", "Plots", "Township"] as const;

export const Route = createFileRoute("/projects/")({
  head: () => ({ meta: [
    { title: "Projects — Shetty's Properties" },
    { name: "description", content: "Explore premium apartments, villas, plots and townships across India — all RERA-verified." },
    { property: "og:title", content: "Projects — Shetty's Properties" },
    { property: "og:description", content: "Premium apartments, villas, plots and townships across India." },
  ] }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const list = useMemo(() => filter === "All" ? projects : projects.filter((p) => p.type === filter), [filter]);
  return (
    <SiteLayout transparentNav>
      <PageHeader eyebrow="Our Portfolio" title="Premium projects, curated for you" description="Every listing is RERA-verified, legally vetted and personally toured by our advisors." image={banner} />
      <section className="py-16">
        <div className="container-pad">
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition ${filter === f ? "bg-navy text-white" : "bg-secondary text-navy hover:bg-gold/20"}`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {list.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.06}><ProjectCard p={p} /></Reveal>
            ))}
          </div>
          {list.length === 0 && <div className="text-center text-muted-foreground py-20">No projects in this category yet.</div>}
        </div>
      </section>
    </SiteLayout>
  );
}
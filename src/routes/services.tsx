import { createFileRoute } from "@tanstack/react-router";
import * as Icons from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { services } from "@/data/site";
import banner from "@/assets/IMG-20260716-WA0004.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({ meta: [
    { title: "Services — Shetty's Properties" },
    { name: "description", content: "End-to-end real estate services: residential sales, plots, investment, home loans, legal and rentals." },
    { property: "og:title", content: "Services — Shetty's Properties" },
    { property: "og:description", content: "End-to-end real estate services across India." },
  ] }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <SiteLayout transparentNav>
      <PageHeader eyebrow="Our Services" title="Everything you need, under one roof" description="From discovery to registration — we handle every step so your journey is smooth, transparent and joyful." image={banner} />
      <section className="py-20">
        <div className="container-pad grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => {
            const Icon = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[s.icon] ?? Icons.Home;
            return (
              <Reveal key={s.title} delay={i * 0.08}>
                <div className="group h-full bg-card rounded-2xl p-8 ring-1 ring-border hover:ring-gold hover:shadow-xl transition">
                  <div className="h-14 w-14 rounded-2xl bg-gold/15 text-gold flex items-center justify-center group-hover:bg-gold group-hover:text-navy transition">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-6 font-serif text-2xl text-navy">{s.title}</h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">{s.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </SiteLayout>
  );
}
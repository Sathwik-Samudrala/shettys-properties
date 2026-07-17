import { createFileRoute } from "@tanstack/react-router";
import { Star, Quote } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { testimonials } from "@/data/site";
import banner from "@/assets/IMG-20260716-WA0004.jpg";

export const Route = createFileRoute("/testimonials")({
  head: () => ({ meta: [
    { title: "Testimonials — Shetty's Properties" },
    { name: "description", content: "Stories from families and investors who trusted Shetty's Properties." },
    { property: "og:title", content: "Testimonials — Shetty's Properties" },
    { property: "og:description", content: "Stories from families and investors who trusted us." },
  ] }),
  component: TestimonialsPage,
});

function TestimonialsPage() {
  return (
    <SiteLayout transparentNav>
      <PageHeader eyebrow="Client Stories" title="Loved by families across India" description="Real people. Real homes. Real futures." image={banner} />
      <section className="py-20">
        <div className="container-pad grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06}>
              <div className="h-full bg-card rounded-2xl p-7 ring-1 ring-border relative">
                <Quote className="absolute top-5 right-5 h-10 w-10 text-gold/25" />
                <div className="flex gap-1 text-gold">
                  {Array.from({ length: t.rating }).map((_, k) => <Star key={k} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="mt-4 text-navy leading-relaxed">"{t.quote}"</p>
                <div className="mt-6 pt-5 border-t border-border">
                  <div className="font-serif text-navy">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
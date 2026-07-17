import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHeader } from "@/components/site/PageHeader";
import { faqs } from "@/data/site";
import banner from "@/assets/IMG-20260716-WA0003.jpg";

export const Route = createFileRoute("/faq")({
  head: () => ({ meta: [
    { title: "FAQ — Shetty's Properties" },
    { name: "description", content: "Answers to common questions about buying, investing and working with Shetty's Properties." },
    { property: "og:title", content: "FAQ — Shetty's Properties" },
    { property: "og:description", content: "Common questions about buying and investing with us." },
  ] }),
  component: FaqPage,
});

function FaqPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <SiteLayout transparentNav>
      <PageHeader eyebrow="Support" title="Frequently asked questions" description="Everything you wanted to know — and a few things you didn't." image={banner} />
      <section className="py-20">
        <div className="container-pad max-w-3xl">
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div key={f.q} className="bg-card rounded-xl ring-1 ring-border overflow-hidden">
                <button className="w-full flex items-center justify-between text-left p-5" onClick={() => setOpen(open === i ? null : i)}>
                  <span className="font-medium text-navy">{f.q}</span>
                  {open === i ? <Minus className="h-4 w-4 text-gold" /> : <Plus className="h-4 w-4 text-gold" />}
                </button>
                {open === i && <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{f.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHeader } from "@/components/site/PageHeader";
import { gallery } from "@/data/site";
import banner from "@/assets/IMG-20260716-WA0001.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({ meta: [
    { title: "Gallery — Shetty's Properties" },
    { name: "description", content: "A visual tour of our premium projects, villas, apartments and gated communities." },
    { property: "og:title", content: "Gallery — Shetty's Properties" },
    { property: "og:description", content: "A visual tour of our premium projects across India." },
  ] }),
  component: GalleryPage,
});

function GalleryPage() {
  const [active, setActive] = useState<number | null>(null);

  const prev = () => setActive((a) => (a === null ? a : (a - 1 + gallery.length) % gallery.length));
  const next = () => setActive((a) => (a === null ? a : (a + 1) % gallery.length));

  return (
    <SiteLayout transparentNav>
      <PageHeader eyebrow="Gallery" title="A glimpse of the lifestyle" description="Every image is a real project we represent — no stock, no fake renders." image={banner} />
      <section className="py-16">
        <div className="container-pad">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {gallery.map((g, i) => (
              <button key={i} onClick={() => setActive(i)} className="block w-full overflow-hidden rounded-2xl group">
                <img src={g} alt="" className="w-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {active !== null && (
        <div className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4" onClick={() => setActive(null)}>
          <button className="absolute top-6 right-6 text-white p-2" onClick={() => setActive(null)}><X className="h-6 w-6" /></button>
          <button className="absolute left-6 text-white p-2" onClick={(e) => { e.stopPropagation(); prev(); }}><ChevronLeft className="h-8 w-8" /></button>
          <img src={gallery[active]} alt="" className="max-h-[90vh] max-w-full rounded-lg" onClick={(e) => e.stopPropagation()} />
          <button className="absolute right-6 text-white p-2" onClick={(e) => { e.stopPropagation(); next(); }}><ChevronRight className="h-8 w-8" /></button>
        </div>
      )}
    </SiteLayout>
  );
}
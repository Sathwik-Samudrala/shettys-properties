import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { MapPin, Phone, MessageCircle, Check, Building2 } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ProjectCard } from "@/components/site/ProjectCard";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { findProject, projects, site, type Project } from "@/data/site";

export const Route = createFileRoute("/projects/$id")({
  loader: ({ params }) => {
    const project = findProject(params.id);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => ({ meta: [
    { title: loaderData ? `${loaderData.project.name} — Shetty's Properties` : "Project — Shetty's Properties" },
    { name: "description", content: loaderData?.project.description ?? "Premium project by Shetty's Properties." },
    { property: "og:title", content: loaderData?.project.name ?? "Project" },
    { property: "og:description", content: loaderData?.project.description ?? "Premium project by Shetty's Properties." },
  ] }),
  component: ProjectDetail,
  notFoundComponent: () => (
    <SiteLayout>
      <div className="container-pad py-32 text-center">
        <h1 className="font-serif text-4xl text-navy">Project not found</h1>
        <Link to="/projects" className="text-gold mt-4 inline-block hover:underline">Back to projects</Link>
      </div>
    </SiteLayout>
  ),
});

function ProjectDetail() {
  const { project } = Route.useLoaderData() as { project: Project };
  const related = projects.filter((p) => p.id !== project.id).slice(0, 3);
  return (
    <SiteLayout transparentNav>
      <section className="relative h-[70vh] min-h-[500px]">
        <img src={project.image} alt={project.name} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/60 via-navy/40 to-navy/95" />
        <div className="relative container-pad h-full flex flex-col justify-end pb-16 pt-20 text-white">
          <div className="flex gap-2 mb-3">
            <span className="rounded-full bg-gold text-navy text-[10px] font-semibold px-3 py-1 tracking-wider uppercase">{project.status}</span>
            <span className="rounded-full bg-white/10 border border-white/20 text-white text-[10px] font-semibold px-3 py-1 tracking-wider uppercase">{project.type}</span>
          </div>
          <h1 className="font-serif text-4xl md:text-6xl">{project.name}</h1>
          <div className="mt-3 flex items-center gap-2 text-white/80"><MapPin className="h-4 w-4" /> {project.location}</div>
          <div className="mt-6 flex flex-wrap gap-4">
            <a href={`tel:${site.phone.replace(/\s/g,"")}`} className="inline-flex items-center gap-2 rounded-full bg-gold text-navy px-5 py-2.5 text-sm font-semibold"><Phone className="h-4 w-4" /> Call Advisor</a>
            <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi, I'm interested in " + project.name)}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white px-5 py-2.5 text-sm font-semibold"><MessageCircle className="h-4 w-4" /> WhatsApp</a>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-pad grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-12">
            <div>
              <div className="text-gold text-xs tracking-[0.35em] uppercase mb-2">Overview</div>
              <h2 className="font-serif text-3xl text-navy">About the project</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">{project.description}</p>
              <div className="mt-6 grid sm:grid-cols-3 gap-4">
                <Stat label="Configuration" value={project.bhk} />
                <Stat label="Area" value={project.area} />
                <Stat label="Starting Price" value={project.price} />
              </div>
            </div>

            <div>
              <h3 className="font-serif text-2xl text-navy">Gallery</h3>
              <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-3">
                {project.gallery.map((g, i) => (
                  <img key={i} src={g} alt="" className="rounded-xl object-cover aspect-square hover:opacity-90 transition" />
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-serif text-2xl text-navy">Amenities</h3>
              <div className="mt-4 grid sm:grid-cols-2 gap-3">
                {project.amenities.map((a) => (
                  <div key={a} className="flex items-center gap-3 bg-secondary/40 rounded-lg p-3">
                    <Check className="h-4 w-4 text-gold" /> <span className="text-sm text-navy">{a}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-serif text-2xl text-navy">What's Nearby</h3>
              <div className="mt-4 grid sm:grid-cols-2 gap-3">
                {project.nearby.map((n) => (
                  <div key={n.name} className="flex items-center justify-between bg-card ring-1 ring-border rounded-lg p-4">
                    <div className="flex items-center gap-2 text-navy"><Building2 className="h-4 w-4 text-gold" />{n.name}</div>
                    <div className="text-sm text-muted-foreground">{n.distance}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-serif text-2xl text-navy">Location</h3>
              <div className="mt-4 aspect-[16/9] w-full rounded-2xl overflow-hidden ring-1 ring-border">
                <iframe
                  title="Project location"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(project.location)}&output=embed`}
                  className="h-full w-full"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 h-fit">
            <div className="bg-card ring-1 ring-border rounded-2xl p-6 shadow-lg">
              <div className="text-gold text-xs tracking-[0.35em] uppercase mb-2">Enquire Now</div>
              <h3 className="font-serif text-2xl text-navy mb-4">Get a free consultation</h3>
              <EnquiryForm subject={project.name} />
            </div>
          </aside>
        </div>
      </section>

      <section className="py-16 bg-secondary/40">
        <div className="container-pad">
          <h2 className="font-serif text-3xl text-navy mb-8">Related projects</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((p) => <ProjectCard key={p.id} p={p} />)}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-card ring-1 ring-border rounded-xl p-4">
      <div className="text-[10px] tracking-widest uppercase text-muted-foreground">{label}</div>
      <div className="font-serif text-lg text-navy mt-1">{value}</div>
    </div>
  );
}
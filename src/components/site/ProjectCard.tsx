import { Link } from "@tanstack/react-router";
import { MapPin, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/site";

export function ProjectCard({ p }: { p: Project }) {
  return (
    <Link
      to="/projects/$id"
      params={{ id: p.id }}
      className="group block bg-card rounded-2xl overflow-hidden shadow-sm ring-1 ring-border hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={p.image}
          alt={p.name}
          className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="rounded-full bg-gold text-navy text-[10px] font-semibold px-3 py-1 tracking-wider uppercase">{p.status}</span>
        </div>
        <div className="absolute top-3 right-3">
          <span className="rounded-full bg-navy/80 text-white text-[10px] font-semibold px-3 py-1 tracking-wider uppercase backdrop-blur">{p.type}</span>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-serif text-xl text-navy">{p.name}</h3>
            <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" /> {p.location}
            </div>
          </div>
          <ArrowUpRight className="h-5 w-5 text-gold shrink-0 group-hover:rotate-45 transition-transform" />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-muted-foreground">
          <div><span className="text-navy font-medium">Config:</span> {p.bhk}</div>
          <div><span className="text-navy font-medium">Area:</span> {p.area}</div>
        </div>
        <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
          <div>
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Starting Price</div>
            <div className="font-serif text-lg text-navy">{p.price}</div>
          </div>
          <span className="text-sm font-semibold text-gold group-hover:underline">View Details</span>
        </div>
      </div>
    </Link>
  );
}
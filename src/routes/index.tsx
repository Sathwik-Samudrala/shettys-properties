import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { ArrowRight, Star, Quote, Plus, Minus } from "lucide-react";
import { useState } from "react";

import { SiteLayout } from "@/components/site/SiteLayout";
import { HeroSlider } from "@/components/site/HeroSlider";
import { SectionHeader } from "@/components/site/SectionHeader";
import { ProjectCard } from "@/components/site/ProjectCard";
import { Reveal } from "@/components/site/Reveal";
import {
  categories,
  faqs,
  gallery,
  projects,
  services,
  site,
  stats,
  testimonials,
  whyChooseUs,
} from "@/data/site";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <SiteLayout transparentNav>
      <HeroSlider />
      <Intro />
      <FeaturedProjects />
      <Services />
      <WhyChooseUs />
      <Stats />
      <Categories />
      <TestimonialsSection />
      <GalleryPreview />
      <FaqSection />
      <Cta />
    </SiteLayout>
  );
}

function Intro() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container-pad grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <div className="text-gold text-xs tracking-[0.35em] uppercase mb-3">About Shetty's Properties</div>
          <h2 className="text-3xl md:text-5xl font-serif text-navy leading-tight">
            Rent is an expense. <span className="text-gold">Owning is an investment.</span>
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Shetty's Properties is your friendly real-estate partner across India — helping families,
            first-time buyers and NRI investors find homes they can truly call their own. Every
            payment you make with us builds your wealth, not someone else's.
          </p>
          <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-sm">
            {["Flexible payment plans", "High ROI opportunities", "World-class lifestyle", "Honest, transparent advice"].map((t) => (
              <li key={t} className="flex items-start gap-2 text-navy">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-gold" /> {t}
              </li>
            ))}
          </ul>
          <Link to="/about" className="inline-flex items-center gap-2 mt-8 text-gold font-semibold hover:underline">
            Discover our story <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="relative">
            <img src={site.logo} alt="Logo" className="hidden" />
            <div className="grid grid-cols-2 gap-4">
              <img src={projects[1].image} alt="" className="rounded-2xl object-cover h-64 w-full" />
              <img src={projects[0].image} alt="" className="rounded-2xl object-cover h-64 w-full mt-10" />
              <img src={projects[2].image} alt="" className="rounded-2xl object-cover h-64 w-full -mt-6" />
              <img src={projects[3].image} alt="" className="rounded-2xl object-cover h-64 w-full mt-4" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-navy text-white rounded-2xl p-6 shadow-xl hidden md:block">
              <div className="font-serif text-3xl text-gold">15+</div>
              <div className="text-xs tracking-widest uppercase">Years of Trust</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured);
  return (
    <section className="py-20 md:py-28 bg-secondary/40">
      <div className="container-pad">
        <SectionHeader eyebrow="Featured Projects" title="Handpicked homes and investments" description="A curated selection of premium residences and land opportunities across India's most sought-after locations." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.1}><ProjectCard p={p} /></Reveal>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/projects" className="inline-flex items-center gap-2 rounded-full bg-navy text-white px-6 py-3 text-sm font-semibold hover:bg-navy/90">
            View All Projects <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-pad">
        <SectionHeader eyebrow="What We Do" title="End-to-end real estate services" description="From discovery to handover — we handle every step so you can focus on the future you're building." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => {
            const Icon = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[s.icon] ?? Icons.Home;
            return (
              <Reveal key={s.title} delay={i * 0.08}>
                <div className="group h-full bg-card rounded-2xl p-7 ring-1 ring-border hover:ring-gold hover:shadow-xl transition-all">
                  <div className="h-12 w-12 rounded-xl bg-gold/15 text-gold flex items-center justify-center group-hover:bg-gold group-hover:text-navy transition">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-serif text-xl text-navy">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28 bg-navy text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `radial-gradient(circle at 20% 20%, var(--gold) 0%, transparent 40%)` }} />
      <div className="container-pad relative grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <div className="text-gold text-xs tracking-[0.35em] uppercase mb-3">Why Choose Us</div>
          <h2 className="text-3xl md:text-5xl font-serif leading-tight">Trusted advisors for the biggest decision of your life.</h2>
          <p className="mt-4 text-white/70">We combine deep market insight with a family-first approach. No pressure, no gimmicks — just honest guidance.</p>
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-5">
          {whyChooseUs.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.08}>
              <div className="rounded-2xl bg-white/5 backdrop-blur p-6 border border-white/10 hover:border-gold/60 transition">
                <div className="font-serif text-xl text-gold">{w.title}</div>
                <p className="mt-2 text-sm text-white/70">{w.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="py-16 bg-background">
      <div className="container-pad grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <div className="font-serif text-4xl md:text-5xl text-navy">{s.value}</div>
            <div className="mt-2 text-xs md:text-sm tracking-widest uppercase text-muted-foreground">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section className="py-20 md:py-28 bg-secondary/40">
      <div className="container-pad">
        <SectionHeader eyebrow="Property Categories" title="Explore by what you love" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.08}>
              <Link to="/projects" className="group block relative rounded-2xl overflow-hidden aspect-[3/4]">
                <img src={c.image} alt={c.name} className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/30 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <div className="font-serif text-2xl">{c.name}</div>
                  <div className="text-xs text-gold tracking-widest uppercase mt-1">{c.count} Listings</div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-pad">
        <SectionHeader eyebrow="Client Stories" title="Loved by families across India" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <div className="h-full bg-card rounded-2xl p-7 ring-1 ring-border relative">
                <Quote className="absolute top-5 right-5 h-8 w-8 text-gold/30" />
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
      </div>
    </section>
  );
}

function GalleryPreview() {
  return (
    <section className="py-20 md:py-28 bg-secondary/40">
      <div className="container-pad">
        <SectionHeader eyebrow="Gallery" title="A glimpse of the lifestyle" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {gallery.slice(0, 8).map((g, i) => (
            <Reveal key={i} delay={i * 0.04}>
              <div className="relative overflow-hidden rounded-xl aspect-square">
                <img src={g} alt="" className="h-full w-full object-cover hover:scale-110 transition-transform duration-500" />
              </div>
            </Reveal>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/gallery" className="text-gold font-semibold hover:underline inline-flex items-center gap-2">View full gallery <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-20 md:py-28">
      <div className="container-pad max-w-3xl">
        <SectionHeader eyebrow="FAQ" title="Everything you wanted to ask" />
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
  );
}

function Cta() {
  return (
    <section className="py-20 md:py-28 bg-navy relative overflow-hidden">
      <img src={projects[3].image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/60" />
      <div className="container-pad relative text-center">
        <div className="text-gold text-xs tracking-[0.4em] uppercase mb-4">Ready When You Are</div>
        <h2 className="font-serif text-4xl md:text-5xl text-white max-w-3xl mx-auto">Your dream home is closer than you think.</h2>
        <p className="mt-4 text-white/70 max-w-xl mx-auto">Book a free, no-obligation site visit today. Our advisors will handle everything.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-gold text-navy px-6 py-3 text-sm font-semibold hover:brightness-110">Book Free Site Visit</Link>
          <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/5 text-white px-6 py-3 text-sm font-semibold hover:bg-white hover:text-navy">Chat on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

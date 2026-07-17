import { createFileRoute } from "@tanstack/react-router";
import { Award, Heart, Target, Users } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHeader } from "@/components/site/PageHeader";
import { SectionHeader } from "@/components/site/SectionHeader";
import { Reveal } from "@/components/site/Reveal";
import { stats, whyChooseUs } from "@/data/site";
import banner from "@/assets/IMG-20260716-WA0000.jpg";
import villa from "@/assets/IMG-20260716-WA0001.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About — Shetty's Properties" },
    { name: "description", content: "Meet Shetty's Properties — trusted advisors helping families across India find premium homes and investments." },
    { property: "og:title", content: "About Shetty's Properties" },
    { property: "og:description", content: "Trusted advisors helping families across India build wealth through real estate." },
  ] }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout transparentNav>
      <PageHeader eyebrow="Our Story" title="Finding spaces. Creating futures." description="A family-first real estate consultancy built on trust, transparency and taste." image={banner} />

      <section className="py-20 md:py-28">
        <div className="container-pad grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <img src={villa} alt="Luxury villa" className="rounded-2xl object-cover h-[520px] w-full" />
          </Reveal>
          <Reveal delay={0.15}>
            <div className="text-gold text-xs tracking-[0.35em] uppercase mb-3">The Beginning</div>
            <h2 className="text-3xl md:text-4xl font-serif text-navy">More than 15 years of matching families with the right homes.</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              Shetty's Properties began with a simple belief: every family deserves an advisor who
              treats their savings with the same care as their own. What started as a boutique
              advisory has grown into one of India's most trusted names in premium residential real
              estate — spanning apartments, villas, plots and integrated townships.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We don't sell homes. We help you buy one — with flexible plans, honest numbers and
              zero pressure. Every project we represent is RERA-verified, legally clean and personally vetted by our leadership team.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 bg-secondary/40">
        <div className="container-pad grid md:grid-cols-2 gap-8">
          <Reveal>
            <div className="bg-card rounded-2xl p-8 ring-1 ring-border h-full">
              <Target className="h-8 w-8 text-gold" />
              <h3 className="mt-4 font-serif text-2xl text-navy">Our Mission</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                To help every Indian family stop renting and start building — through curated,
                RERA-verified real estate, flexible payment plans and advice you can trust.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="bg-card rounded-2xl p-8 ring-1 ring-border h-full">
              <Heart className="h-8 w-8 text-gold" />
              <h3 className="mt-4 font-serif text-2xl text-navy">Our Vision</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                To become India's most loved premium real estate consultancy — known for honesty,
                design taste and lifelong client relationships.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20">
        <div className="container-pad">
          <SectionHeader eyebrow="Milestones" title="Numbers that make us proud" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="text-center bg-card rounded-2xl p-8 ring-1 ring-border">
                <div className="font-serif text-4xl text-navy">{s.value}</div>
                <div className="mt-2 text-xs tracking-widest uppercase text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-navy text-white">
        <div className="container-pad">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <div className="text-gold text-xs tracking-[0.35em] uppercase mb-3">Why Choose Us</div>
            <h2 className="text-3xl md:text-4xl font-serif">Advantages you'll feel from day one</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyChooseUs.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.08}>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 h-full">
                  <div className="h-10 w-10 rounded-lg bg-gold/20 text-gold flex items-center justify-center">
                    {i % 2 === 0 ? <Award className="h-5 w-5" /> : <Users className="h-5 w-5" />}
                  </div>
                  <div className="mt-4 font-serif text-lg text-gold">{w.title}</div>
                  <p className="mt-2 text-sm text-white/70">{w.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
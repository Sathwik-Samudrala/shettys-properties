import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone, MessageCircle, Instagram, Facebook, Linkedin, Youtube } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHeader } from "@/components/site/PageHeader";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { site } from "@/data/site";
import banner from "@/assets/IMG-20260716-WA0002.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact — Shetty's Properties" },
    { name: "description", content: "Book a free site visit or chat with a Shetty's Properties advisor today." },
    { property: "og:title", content: "Contact — Shetty's Properties" },
    { property: "og:description", content: "Book a free site visit or chat with an advisor today." },
  ] }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout transparentNav>
      <PageHeader eyebrow="Get in Touch" title="Let's find your future home" description="Call, WhatsApp or fill the form — an advisor responds within a few hours." image={banner} />

      <section className="py-20">
        <div className="container-pad grid lg:grid-cols-2 gap-10">
          <div className="space-y-6">
            <InfoRow icon={<Phone className="h-5 w-5" />} label="Call us" value={site.phone} href={`tel:${site.phone.replace(/\s/g,"")}`} />
            <InfoRow icon={<MessageCircle className="h-5 w-5" />} label="WhatsApp" value="Chat instantly with an advisor" href={`https://wa.me/${site.whatsapp}`} />
            <InfoRow icon={<Mail className="h-5 w-5" />} label="Email" value={site.email} href={`mailto:${site.email}`} />
            <InfoRow icon={<MapPin className="h-5 w-5" />} label="Office" value={site.address} />

            <div>
              <div className="text-gold text-xs tracking-[0.35em] uppercase mb-3">Follow us</div>
              <div className="flex gap-3">
                <a href={site.socials.instagram} className="p-3 rounded-full bg-navy text-white hover:bg-gold hover:text-navy transition"><Instagram className="h-4 w-4" /></a>
                <a href={site.socials.facebook} className="p-3 rounded-full bg-navy text-white hover:bg-gold hover:text-navy transition"><Facebook className="h-4 w-4" /></a>
                <a href={site.socials.linkedin} className="p-3 rounded-full bg-navy text-white hover:bg-gold hover:text-navy transition"><Linkedin className="h-4 w-4" /></a>
                <a href={site.socials.youtube} className="p-3 rounded-full bg-navy text-white hover:bg-gold hover:text-navy transition"><Youtube className="h-4 w-4" /></a>
              </div>
            </div>

            <div className="aspect-[16/10] rounded-2xl overflow-hidden ring-1 ring-border">
              <iframe title="Office location" src={`https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`} className="h-full w-full" loading="lazy" />
            </div>
          </div>

          <div className="bg-card ring-1 ring-border rounded-2xl p-8 shadow-lg h-fit">
            <div className="text-gold text-xs tracking-[0.35em] uppercase mb-2">Enquire</div>
            <h2 className="font-serif text-3xl text-navy mb-6">Book a free site visit</h2>
            <EnquiryForm subject="Free Site Visit" />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function InfoRow({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href?: string }) {
  const inner = (
    <div className="flex items-start gap-4 p-5 rounded-2xl bg-card ring-1 ring-border hover:ring-gold transition">
      <div className="h-10 w-10 rounded-xl bg-gold/15 text-gold flex items-center justify-center">{icon}</div>
      <div>
        <div className="text-[10px] tracking-widest uppercase text-muted-foreground">{label}</div>
        <div className="font-medium text-navy mt-0.5">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{inner}</a> : inner;
}
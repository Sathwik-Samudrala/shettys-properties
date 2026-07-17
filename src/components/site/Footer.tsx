import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-navy text-white/80">
      <div className="container-pad py-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img src={site.logo} alt="" className="h-12 w-12 rounded-full object-cover ring-2 ring-gold/60" />
            <div>
              <div className="font-serif text-lg text-white">SHETTY'S</div>
              <div className="text-gold text-[10px] tracking-[0.3em]">PROPERTIES</div>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            {site.tagline} Premium apartments, villas and plots — curated by advisors who put families first.
          </p>
          <div className="mt-5 flex gap-3">
            <a href={site.socials.instagram} aria-label="Instagram" className="p-2 rounded-full bg-white/5 hover:bg-gold hover:text-navy transition"><Instagram className="h-4 w-4" /></a>
            <a href={site.socials.facebook} aria-label="Facebook" className="p-2 rounded-full bg-white/5 hover:bg-gold hover:text-navy transition"><Facebook className="h-4 w-4" /></a>
            <a href={site.socials.linkedin} aria-label="LinkedIn" className="p-2 rounded-full bg-white/5 hover:bg-gold hover:text-navy transition"><Linkedin className="h-4 w-4" /></a>
            <a href={site.socials.youtube} aria-label="YouTube" className="p-2 rounded-full bg-white/5 hover:bg-gold hover:text-navy transition"><Youtube className="h-4 w-4" /></a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-serif text-lg mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {[
              { to: "/about", label: "About Us" },
              { to: "/projects", label: "Projects" },
              { to: "/gallery", label: "Gallery" },
              { to: "/testimonials", label: "Testimonials" },
              { to: "/faq", label: "FAQ" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-gold transition-colors">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-serif text-lg mb-4">Services</h4>
          <ul className="space-y-2 text-sm">
            <li>Residential Sales</li>
            <li>Plots & Land Advisory</li>
            <li>Investment Consulting</li>
            <li>Home Loan Assistance</li>
            <li>Legal & Documentation</li>
            <li>Resale & Rental</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-serif text-lg mb-4">Get in Touch</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 text-gold" /> {site.address}</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-gold" /> <a href={`tel:${site.phone.replace(/\s/g,"")}`} className="hover:text-gold">{site.phone}</a></li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-gold" /> <a href={`mailto:${site.email}`} className="hover:text-gold break-all">{site.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-pad py-5 text-xs text-white/50 flex flex-col sm:flex-row justify-between gap-2">
          <div>© {new Date().getFullYear()} Shetty's Properties. All rights reserved.</div>
          <div>Finding Spaces. Creating Futures.</div>
        </div>
      </div>
    </footer>
  );
}
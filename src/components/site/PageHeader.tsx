export function PageHeader({ eyebrow, title, description, image }: { eyebrow?: string; title: string; description?: string; image: string }) {
  return (
    <section className="relative h-[55vh] min-h-[380px] w-full overflow-hidden">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/60 to-navy/90" />
      <div className="relative container-pad h-full flex flex-col justify-center pt-20">
        {eyebrow && <div className="text-gold text-xs tracking-[0.4em] uppercase mb-3">{eyebrow}</div>}
        <h1 className="text-4xl md:text-6xl font-serif text-white max-w-3xl">{title}</h1>
        {description && <p className="mt-4 text-white/80 max-w-2xl">{description}</p>}
      </div>
    </section>
  );
}
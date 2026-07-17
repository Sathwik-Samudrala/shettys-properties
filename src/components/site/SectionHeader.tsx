export function SectionHeader({
  eyebrow,
  title,
  description,
  center = true,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "text-center max-w-2xl mx-auto mb-12" : "max-w-2xl mb-10"}>
      {eyebrow && (
        <div className="text-gold text-xs tracking-[0.35em] font-semibold mb-3 uppercase">{eyebrow}</div>
      )}
      <h2 className="text-3xl md:text-4xl font-serif text-navy">{title}</h2>
      {description && <p className="mt-4 text-muted-foreground">{description}</p>}
    </div>
  );
}
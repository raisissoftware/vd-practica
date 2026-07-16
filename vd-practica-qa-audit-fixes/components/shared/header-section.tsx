interface HeaderSectionProps {
  label?: string;
  title: string;
  subtitle?: string;
}

export function HeaderSection({ label, title, subtitle }: HeaderSectionProps) {
  return (
    <div className="flex flex-col items-center text-center" style={{ fontFamily: "'Outfit', sans-serif" }}>
      {label ? (
        <div className="text-rose-500 mb-4 font-bold uppercase tracking-widest text-xs" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          {label}
        </div>
      ) : null}
      <h2 className="text-3xl md:text-4xl lg:text-[40px] font-extrabold tracking-tight text-slate-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-balance text-lg text-slate-500 leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

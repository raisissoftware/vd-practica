interface HeaderSectionProps {
  label?: string;
  title: string;
  subtitle?: string;
}

export function HeaderSection({ label, title, subtitle }: HeaderSectionProps) {
  return (
    <div className="flex flex-col items-center text-center">
      {label ? (
        <div className="inline-flex items-center rounded-full bg-[#FFF3D6] border border-[#F7B44A]/30 px-3 py-1 text-xs font-bold text-[#C47D20] uppercase tracking-wider mb-4">
          {label}
        </div>
      ) : null}
      <h2 className="font-heading text-3xl md:text-4xl lg:text-[40px] font-extrabold text-[#3B352F]">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-6 text-balance text-lg text-[#6C665F] max-w-2xl">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

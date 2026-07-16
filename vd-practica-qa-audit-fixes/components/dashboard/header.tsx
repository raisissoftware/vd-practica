interface DashboardHeaderProps {
  heading: string;
  text?: string;
  children?: React.ReactNode;
}

export function DashboardHeader({
  heading,
  text,
  children,
}: DashboardHeaderProps) {
  return (
    <div className="flex items-center justify-between pb-2">
      <div className="flex flex-col gap-1">
        <h1
          className="text-2xl font-black text-slate-900 dark:text-white"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {heading}
        </h1>
        {text && (
          <p
            className="text-sm text-slate-500"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            {text}
          </p>
        )}
      </div>
      {children}
    </div>
  );
}

export default function AdminPanelLoading() {
  return (
    <div className="min-h-full animate-pulse p-7">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <div className="h-7 w-52 rounded-lg bg-slate-200/70" />
          <div className="mt-2 h-3 w-64 rounded bg-slate-100" />
        </div>
        <div className="flex gap-2.5">
          <div className="h-9 w-40 rounded-xl bg-slate-100" />
          <div className="h-9 w-10 rounded-xl bg-slate-100" />
        </div>
      </div>
      <div className="mb-6 flex gap-3">
        <div className="h-9 w-40 rounded-xl bg-slate-200/70" />
        <div className="h-9 w-32 rounded-xl bg-slate-100" />
      </div>
      <div className="mb-5 grid grid-cols-4 gap-3.5">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-28 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between">
              <div className="h-3 w-20 rounded bg-slate-100" />
              <div className="h-9 w-9 rounded-xl bg-slate-100" />
            </div>
            <div className="mt-4 h-7 w-16 rounded-lg bg-slate-200/70" />
            <div className="mt-3 h-3 w-24 rounded bg-slate-100" />
          </div>
        ))}
      </div>
      <div className="mb-5 flex gap-4">
        <div className="h-52 flex-1 rounded-2xl border border-slate-100 bg-white shadow-sm" />
        <div className="h-52 w-[280px] rounded-2xl border border-slate-100 bg-white shadow-sm" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="h-44 rounded-2xl border border-slate-100 bg-white shadow-sm" />
        <div className="h-44 rounded-2xl border border-slate-100 bg-white shadow-sm" />
      </div>
    </div>
  );
}

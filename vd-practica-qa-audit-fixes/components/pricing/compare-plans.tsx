import { PlansRow } from "@/types";
import { CircleCheck, Info } from "lucide-react";

import { comparePlans, plansColumns } from "@/config/subscriptions";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import MaxWidthWrapper from "@/components/shared/max-width-wrapper";

export function ComparePlans() {
  const renderCell = (value: string | boolean | null) => {
    if (value === null) return "—";
    if (typeof value === "boolean")
      return value ? <CircleCheck className="mx-auto size-5 text-emerald-500" /> : "—";
    return value;
  };

  return (
    <MaxWidthWrapper>
      <div className="text-center mb-10 mt-16">
        <span className="badge-cyber-cyan mb-4 inline-flex">SPECIFICAȚII</span>
        <h2 className="text-3xl font-extrabold text-slate-900 mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          Compară Planurile Noastre
        </h2>
        <p className="text-slate-500 text-sm font-semibold" style={{ fontFamily: "'Outfit', sans-serif" }}>
          Găsește soluția ideală adaptată complexității și obiectivelor companiei tale.
        </p>
      </div>

      <div className="my-10 overflow-x-scroll max-lg:mx-[-0.8rem] md:overflow-x-visible">
        <table className="w-full table-fixed border-collapse rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm bg-white">
          <thead>
            <tr className="divide-x divide-slate-100 border-b border-slate-200">
              <th className="sticky left-0 z-20 w-40 bg-slate-50 p-5 md:w-1/4 text-left font-bold text-xs uppercase tracking-wider text-slate-400" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Caracteristici</th>
              {plansColumns.map((col) => (
                <th
                  key={col}
                  className="sticky z-10 w-40 bg-slate-50 p-5 font-bold text-sm uppercase tracking-wider text-slate-800 md:w-auto"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 divide-x divide-slate-100">
            {comparePlans.map((row: PlansRow, index: number) => (
              <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                <td
                  data-tip={row.tooltip ? row.tooltip : ""}
                  className="sticky left-0 bg-white md:bg-transparent border-r border-slate-100"
                >
                  <div className="flex items-center justify-between space-x-2 p-5">
                    <span className="text-sm font-semibold text-slate-700" style={{ fontFamily: "'Outfit', sans-serif" }}>
                      {row.feature}
                    </span>
                    {row.tooltip && (
                      <Popover>
                        <PopoverTrigger className="rounded p-1 hover:bg-slate-100 transition-colors">
                          <Info className="size-[16px] text-slate-400" />
                        </PopoverTrigger>
                        <PopoverContent
                          side="top"
                          className="max-w-80 p-4 text-xs font-medium text-slate-500 rounded-xl"
                        >
                          {row.tooltip}
                        </PopoverContent>
                      </Popover>
                    )}
                  </div>
                </td>
                {plansColumns.map((col) => (
                  <td
                    key={col}
                    className="p-5 text-center text-sm font-medium text-slate-500"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {renderCell(row[col])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </MaxWidthWrapper>
  );
}

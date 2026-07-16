import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import MaxWidthWrapper from "@/components/shared/max-width-wrapper";

export const metadata = {
  title: "Parteneri Strategici | VreauDigitalizare",
  description: "Descoperă partenerii de încredere alături de care transformăm digital afacerile din România.",
};

const services = [
  "Consultanță strategică în Resurse Umane",
  "Recrutare și onboarding digitalizat",
  "Managementul performanței angajaților",
  "Dezvoltarea programelor de training și coaching",
  "Optimizarea proceselor de evaluare internă",
  "Politici de retenție și employer branding"
];

export default function PartnersPage() {
  return (
    <div className="relative min-h-screen overflow-hidden py-20 md:py-32 bg-cyber-hero">
      {/* Background patterns */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-grid-cyber opacity-40" />
        <div className="absolute top-[10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-rose-500/10 blur-[120px]" />
      </div>

      <MaxWidthWrapper className="relative z-10">
        <div className="mx-auto max-w-5xl">
          {/* Header */}
          <div className="mb-16 text-center max-w-2xl mx-auto">
            <span className="badge-cyber-rose mb-4 inline-flex">Colaborare de Elită</span>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Parteneriate Strategice
            </h1>
            <p className="text-lg text-slate-500" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Combinăm expertiza academică, operațională și tehnologică pentru a genera un ROI real în afacerea ta.
            </p>
          </div>

          {/* Partner Card: Bento Asymmetry */}
          <div
            className="overflow-hidden rounded-3xl bg-white transition-all duration-300 border border-slate-200/80"
            style={{
              boxShadow: "0 4px 20px -2px rgba(6, 182, 212, 0.04)"
            }}
          >
            <div className="grid md:grid-cols-12">
              {/* Image Section */}
              <div className="relative md:col-span-5 flex items-center justify-center bg-slate-50 p-8 md:border-r border-slate-200/80">
                <Image
                  src="/partners/hr-lab-usv.jpg"
                  alt="HR Lab USV"
                  width={600}
                  height={600}
                  className="h-auto w-full max-w-[280px] object-contain transition-transform duration-500 hover:scale-105 rounded-2xl"
                />
              </div>

              {/* Content Section */}
              <div className="md:col-span-7 flex flex-col justify-center p-8 md:p-12">
                <div className="mb-6">
                  <span className="text-[10px] font-black uppercase tracking-widest text-rose-500" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Parteneriat cu conf. univ. dr. Carmen CHASOVSCHI
                  </span>
                  <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 mt-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    HR Lab USV
                  </h2>
                </div>

                <p className="mb-8 leading-relaxed text-slate-600 text-sm md:text-base" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  Îmbinăm inovația digitală cu excelența academică și expertiza avansată în resurse umane. Împreună cu <strong>HR Lab USV</strong> și echipa coordonată de conf. univ. dr. Carmen Chasovschi, oferim strategii moderne pentru a transforma nu doar infrastructura tehnologică a companiei tale, ci și capitalul uman care o susține.
                </p>

                <div className="mb-10">
                  <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-400" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Direcții de Cooperare
                  </h4>
                  <ul className="grid gap-3 sm:grid-cols-2" style={{ fontFamily: "'Outfit', sans-serif" }}>
                    {services.map((service, index) => (
                      <li key={index} className="flex items-start gap-2 text-xs font-semibold text-slate-700">
                        <div className="flex size-4 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 mt-0.5">
                          <Check className="size-2.5" strokeWidth={3} />
                        </div>
                        <span>{service}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto">
                  <Link href="/chestionare">
                    <button
                      className="btn-cyber-primary group"
                    >
                      Începe evaluarea gratuită
                      <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </MaxWidthWrapper>
    </div>
  );
}

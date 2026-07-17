"use client";

import { useState } from "react";
import Link from "next/link";
import { ShieldCheck, Zap, CheckCircle2, ArrowRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  message: string;
  gdpr: boolean;
}

type FormStatus = "idle" | "loading" | "success" | "error";

// ─── Sub-components ───────────────────────────────────────────────────────────

function InputField({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  required,
}: {
  label: string;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] font-bold uppercase tracking-widest text-[#6C665F]">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="flex h-11 w-full rounded-xl border border-[#F1E8DA] bg-white px-4 py-2 text-sm text-[#3B352F] placeholder:text-[#6C665F]/50 focus:outline-none focus:border-[#7FA34A] focus:ring-2 focus:ring-[#7FA34A]/20 hover:border-[#F7B44A]/50 transition-all duration-200"
      />
    </div>
  );
}

function TrustPoint({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <li className="flex items-start gap-3">
      <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-[#F0F7E6] mt-0.5">
        {icon}
      </div>
      <div>
        <div className="text-sm font-semibold text-[#3B352F]">{title}</div>
        <div className="text-xs text-[#6C665F] mt-0.5 leading-relaxed">{subtitle}</div>
      </div>
    </li>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────

export default function CtaContactSection() {
  const [form, setForm] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    message: "",
    gdpr: false,
  });
  const [status, setStatus] = useState<FormStatus>("idle");

  const set = (field: keyof FormData) => (value: string | boolean) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  async function handleSubmit() {
    if (!form.gdpr) return;
    setStatus("loading");

    try {
      await new Promise((r) => setTimeout(r, 1200));
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="relative overflow-hidden rounded-2xl bg-[#FFF9F1] border border-[#F1E8DA] px-8 py-16 lg:px-16 lg:py-20">
      {/* Ambient warm glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_80%_at_25%_55%,rgba(247,180,74,0.08)_0%,transparent_70%)]" />
      <div className="pointer-events-none absolute -bottom-16 -right-16 size-64 rounded-full bg-[#94B95C]/8 blur-3xl -z-10" />

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

        {/* ── LEFT — text + trust points ── */}
        <div className="flex flex-col gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3D6] border border-[#F7B44A]/30 px-3 py-1 text-xs font-bold text-[#C47D20] uppercase tracking-wider mb-4">
              Începe transformarea
            </span>
            <h2 className="text-3xl font-extrabold text-[#3B352F] lg:text-4xl leading-tight">
              Gata să digitalizezi?
            </h2>
          </div>

          <p className="text-[#6C665F] leading-relaxed text-sm lg:text-base">
            Solicită o consultație pentru a discuta nevoile tale specifice. Experții noștri te vor ghida prin capabilitățile platformei și soluțiile adaptate pentru tine.
          </p>

          <ul className="flex flex-col gap-5 mt-2">
            <TrustPoint
              icon={<ShieldCheck className="size-4 text-[#7FA34A]" />}
              title="Securitate Enterprise"
              subtitle="Auth, 2FA și conformitate GDPR completă — incluse din start."
            />
            <TrustPoint
              icon={<Zap className="size-4 text-[#F7B44A]" />}
              title="Implementare Rapidă"
              subtitle="Chestionarele tale live în minute, nu săptămâni."
            />
            <TrustPoint
              icon={<CheckCircle2 className="size-4 text-[#94B95C]" />}
              title="Fără costuri ascunse"
              subtitle="Evaluarea inițială este gratuită. Plătești doar ce ai nevoie."
            />
          </ul>
        </div>

        {/* ── RIGHT — form card ── */}
        <div className="rounded-2xl border border-[#F1E8DA] bg-white p-7 lg:p-8 shadow-warm-md">

          {status === "success" ? (
            // Success state
            <div className="flex flex-col items-center justify-center gap-4 py-8 text-center">
              <div className="flex size-16 items-center justify-center rounded-full bg-[#F0F7E6]">
                <CheckCircle2 className="size-8 text-[#7FA34A]" />
              </div>
              <h3 className="text-xl font-bold text-[#3B352F]">Mesaj trimis!</h3>
              <p className="text-sm text-[#6C665F] max-w-xs">
                Mulțumim! Te vom contacta în maxim 24 de ore la adresa de email furnizată.
              </p>
              <button
                onClick={() => { setStatus("idle"); setForm({ firstName: "", lastName: "", email: "", company: "", message: "", gdpr: false }); }}
                className="mt-2 text-sm text-[#7FA34A] hover:text-[#7FA34A]/80 transition-colors underline underline-offset-2"
              >
                Trimite alt mesaj
              </button>
            </div>
          ) : (
            <>
              {/* Name row */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <InputField
                  label="Prenume"
                  placeholder="Ion"
                  value={form.firstName}
                  onChange={set("firstName")}
                  required
                />
                <InputField
                  label="Nume"
                  placeholder="Popescu"
                  value={form.lastName}
                  onChange={set("lastName")}
                  required
                />
              </div>

              {/* Email */}
              <div className="mb-4">
                <InputField
                  label="Email de serviciu"
                  type="email"
                  placeholder="ion@compania.ro"
                  value={form.email}
                  onChange={set("email")}
                  required
                />
              </div>

              {/* Company */}
              <div className="mb-4">
                <InputField
                  label="Companie"
                  placeholder="Acme SRL"
                  value={form.company}
                  onChange={set("company")}
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5 mb-5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-[#6C665F]">
                  Cum te putem ajuta?
                </label>
                <textarea
                  rows={3}
                  placeholder="Spune-ne despre obiectivele tale de digitalizare..."
                  value={form.message}
                  onChange={(e) => set("message")(e.target.value)}
                  className="flex w-full rounded-xl border border-[#F1E8DA] bg-white px-4 py-3 text-sm text-[#3B352F] placeholder:text-[#6C665F]/50 focus:outline-none focus:border-[#7FA34A] focus:ring-2 focus:ring-[#7FA34A]/20 hover:border-[#F7B44A]/50 transition-all duration-200 resize-none"
                />
              </div>

              {/* GDPR */}
              <div className="flex items-start gap-2.5 mb-6">
                <input
                  type="checkbox"
                  id="gdpr-cta"
                  checked={form.gdpr}
                  onChange={(e) => set("gdpr")(e.target.checked)}
                  className="mt-0.5 size-4 shrink-0 rounded border-[#F1E8DA] accent-[#7FA34A] cursor-pointer"
                />
                <label htmlFor="gdpr-cta" className="text-xs text-[#6C665F] leading-relaxed cursor-pointer">
                  Sunt de acord cu{" "}
                  <Link href="/privacy" className="text-[#7FA34A] hover:text-[#7FA34A]/80 transition-colors underline underline-offset-2">
                    Politica de confidențialitate
                  </Link>{" "}
                  și îmi dau acordul ca vreaudigitalizare.eu să stocheze datele mele pentru a răspunde solicitării.
                </label>
              </div>

              {/* Submit */}
              <button
                type="button"
                disabled={!form.gdpr || status === "loading"}
                onClick={handleSubmit}
                className="w-full rounded-xl bg-gradient-to-r from-[#F7B44A] to-[#F6D85A] px-4 py-3 text-sm font-bold text-[#3B352F] transition-all duration-200 hover:shadow-mango-md hover:scale-[1.01] active:scale-[0.99] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {status === "loading" ? (
                  <>
                    <svg className="size-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Se trimite...
                  </>
                ) : (
                  <>Solicită consultație <ArrowRight className="size-4" /></>
                )}
              </button>

              {status === "error" && (
                <p className="mt-3 text-center text-xs text-[#E87A63]">
                  A apărut o eroare. Încearcă din nou sau scrie-ne la contact@vreaudigitalizare.eu
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, ShieldCheck, Zap, ArrowRight, Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";

const BENEFITS = [
  "Răspundem în maximum 24 de ore",
  "Consultanță inițială 100% gratuită",
  "Audit tehnic preliminar inclus",
  "Propunere transparentă, fără costuri ascunse",
  "Garanția confidențialității datelor tale (NDA)",
];

export function LeadCaptureForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    industry: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!formData.email || !formData.company) {
      setError("Te rugăm să completezi câmpurile obligatorii.");
      return;
    }
    const submitted = sessionStorage.getItem("submitted_lead_email");
    if (submitted === formData.email) { setSuccess(true); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `${formData.firstName} ${formData.lastName}`.trim(),
          email: formData.email,
          phone: "",
          source: "homepage_lead_form",
          responses: { company: formData.company, industry: formData.industry, message: formData.message }
        }),
      });
      if (!res.ok) throw new Error("Eroare la trimiterea mesajului.");
      sessionStorage.setItem("submitted_lead_email", formData.email);
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || "Eroare la trimitere.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #ffffff 0%, #f0fdf4 100%)" }}
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-[20%] left-[-5%] h-[400px] w-[400px] rounded-full blur-3xl opacity-20"
          style={{ background: "radial-gradient(circle, rgba(16,185,129,0.16), transparent)" }} />
        <div className="absolute bottom-[10%] right-[-5%] h-[350px] w-[350px] rounded-full blur-3xl opacity-15"
          style={{ background: "radial-gradient(circle, rgba(249,115,22,0.12), transparent)" }} />
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-xl pt-4"
          >
            <span className="badge-em mb-5 inline-flex">
              <Mail className="size-3" />
              Hai să vorbim
            </span>
            <h2 className="text-3xl font-extrabold sm:text-4xl md:text-5xl text-slate-900 mb-6">
              Hai să vorbim despre{" "}
              <span className="text-brand">afacerea ta</span>
            </h2>
            <p className="text-lg text-slate-500 mb-10 leading-relaxed">
              Fie că vrei o evaluare detaliată sau ai deja un proiect în minte, suntem gata să te ajutăm.
            </p>
            <ul className="space-y-4 mb-10">
              {BENEFITS.map((val, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full" style={{ background: "rgba(16,185,129,0.12)" }}>
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  </div>
                  {val}
                </li>
              ))}
            </ul>
            <div className="flex gap-3">
              <div className="flex items-center gap-2 text-sm text-slate-600 font-medium rounded-xl px-4 py-2.5 border"
                style={{ background: "rgba(16,185,129,0.06)", borderColor: "rgba(16,185,129,0.18)" }}>
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                Date securizate
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600 font-medium rounded-xl px-4 py-2.5 border"
                style={{ background: "rgba(249,115,22,0.06)", borderColor: "rgba(249,115,22,0.18)" }}>
                <Zap className="h-4 w-4 text-orange-500" />
                Răspuns rapid
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Form card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-3xl blur-2xl opacity-15"
              style={{ background: "linear-gradient(135deg, #059669, #f97316)" }} />
            <div className="relative rounded-3xl p-6 md:p-10 overflow-hidden bg-white"
              style={{
                border: "1.5px solid rgba(16,185,129,0.18)",
                boxShadow: "0 8px 40px rgba(16,185,129,0.10), 0 2px 8px rgba(0,0,0,0.05)"
              }}
            >
              {/* Top tri-color bar */}
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl"
                style={{ background: "linear-gradient(90deg, #059669, #0d9488, #f97316)" }} />

              {success ? (
                <div className="flex flex-col items-center justify-center text-center py-12">
                  <div className="h-16 w-16 rounded-full flex items-center justify-center mb-6"
                    style={{ background: "rgba(16,185,129,0.10)" }}>
                    <CheckCircle2 className="h-8 w-8 text-emerald-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">Mesaj trimis!</h3>
                  <p className="text-slate-500 leading-relaxed">Un specialist te va contacta în cel mai scurt timp.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 mt-4">
                  {error && (
                    <div className="p-3 text-sm text-rose-600 bg-rose-50 border border-rose-200 rounded-xl">{error}</div>
                  )}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase text-slate-500 tracking-wider">Prenume</label>
                      <Input required className="h-11 rounded-xl border-slate-200 bg-slate-50/50"
                        value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} placeholder="Ion" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase text-slate-500 tracking-wider">Nume</label>
                      <Input required className="h-11 rounded-xl border-slate-200 bg-slate-50/50"
                        value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} placeholder="Popescu" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase text-slate-500 tracking-wider">Email de serviciu *</label>
                    <Input required type="email" className="h-11 rounded-xl border-slate-200 bg-slate-50/50"
                      value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="ion@compania.ro" />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase text-slate-500 tracking-wider">Companie *</label>
                      <Input required className="h-11 rounded-xl border-slate-200 bg-slate-50/50"
                        value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} placeholder="Compania SRL" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold uppercase text-slate-500 tracking-wider">Industrie</label>
                      <select
                        className="flex h-11 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-400/30 focus:border-emerald-400 transition-all"
                        value={formData.industry} onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                      >
                        <option value="">Alege...</option>
                        <option value="IT">IT / Software</option>
                        <option value="Productie">Producție</option>
                        <option value="Retail">Retail & E-commerce</option>
                        <option value="Servicii">Servicii Profesionale</option>
                        <option value="Logistica">Logistică & Transport</option>
                        <option value="Altele">Altele</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase text-slate-500 tracking-wider">Cu ce te putem ajuta?</label>
                    <Textarea className="min-h-[100px] rounded-xl border-slate-200 bg-slate-50/50 resize-none"
                      value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Descrie pe scurt..." />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-xl font-bold text-sm text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 flex items-center justify-center gap-2"
                    style={{
                      height: "48px",
                      background: loading ? "rgba(5,150,105,0.6)" : "linear-gradient(135deg, #059669, #0d9488)",
                      boxShadow: "0 6px 20px rgba(5,150,105,0.30)"
                    }}
                  >
                    {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Se trimite...</> : <>Trimite mesajul <ArrowRight className="h-4 w-4" /></>}
                  </button>
                  <p className="text-[11px] text-slate-400 text-center">
                    Prin trimitere, ești de acord cu{" "}
                    <a href="/gdpr" className="underline hover:text-emerald-600 transition-colors">Politica GDPR</a>.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

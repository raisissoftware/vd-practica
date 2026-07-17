"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, ShieldCheck, Zap } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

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

    const submittedEmail = sessionStorage.getItem("submitted_lead_email");
    if (submittedEmail === formData.email) {
      setSuccess(true);
      return;
    }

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
          responses: {
            company: formData.company,
            industry: formData.industry,
            message: formData.message,
          }
        }),
      });

      if (!res.ok) {
        throw new Error("Eroare la trimiterea mesajului.");
      }

      sessionStorage.setItem("submitted_lead_email", formData.email);
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || "Eroare la trimiterea mesajului.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white border-t border-[#F1E8DA] relative">
      <div className="mx-auto max-w-7xl px-4 md:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left Column */}
          <div className="max-w-xl lg:pt-4">
            <span className="inline-flex items-center gap-1.5 rounded-none bg-[#F0F7E6] border border-[#94B95C]/30 px-3 py-1 text-xs font-bold text-[#7FA34A] uppercase tracking-wider mb-6">
              Contact
            </span>
            <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl mb-6 text-[#3B352F]">
              Hai să vorbim despre afacerea ta
            </h2>
            <p className="text-lg text-[#6C665F] mb-8">
              Fie că vrei o evaluare detaliată sau ai deja un proiect în minte, suntem aici să te ajutăm să scalezi eficient.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                "Răspundem în maximum 24 de ore",
                "Consultanță inițială 100% gratuită",
                "Audit tehnic preliminar inclus",
                "Propunere transparentă, fără costuri ascunse",
                "Garanția confidențialității datelor tale (NDA)"
              ].map((val, i) => (
                <li key={i} className="flex items-center text-[#3B352F] font-medium">
                  <div className="flex h-6 w-6 items-center justify-center rounded-none bg-[#F0F7E6] mr-3 flex-shrink-0 border border-[#7FA34A]/20">
                    <CheckCircle2 className="h-4 w-4 text-[#7FA34A]" />
                  </div>
                  <span>{val}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 text-sm text-[#6C665F] font-medium bg-[#FFF9F1] px-4 py-2 rounded-none border border-[#F1E8DA]">
                <ShieldCheck className="h-4 w-4 text-[#7FA34A]" />
                Date securizate
              </div>
              <div className="flex items-center gap-2 text-sm text-[#6C665F] font-medium bg-[#FFF9F1] px-4 py-2 rounded-none border border-[#F1E8DA]">
                <Zap className="h-4 w-4 text-[#F7B44A]" />
                Răspuns rapid
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="bg-[#FFF9F1] rounded-none border border-[#F1E8DA] p-6 md:p-8 shadow-warm-md relative overflow-hidden">
            {success ? (
              <div className="flex flex-col items-center justify-center text-center py-12 animate-fade-in">
                <div className="h-16 w-16 bg-[#F0F7E6] text-[#7FA34A] rounded-none flex items-center justify-center mb-6 border border-[#7FA34A]/20">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-[#3B352F]">Mesaj trimis cu succes!</h3>
                <p className="text-[#6C665F]">
                  Îți mulțumim pentru interes. Un specialist te va contacta în cel mai scurt timp la adresa de email furnizată.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                {error && (
                  <div className="p-3 text-sm text-[#E87A63] bg-[#FEF2EF] border border-[#E87A63]/20 rounded-none">
                    {error}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase text-[#6C665F] tracking-wide">Prenume</label>
                    <Input
                      required
                      placeholder="Ion"
                      value={formData.firstName}
                      onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                      className="rounded-none border-[#F1E8DA] focus:border-[#7FA34A] focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase text-[#6C665F] tracking-wide">Nume</label>
                    <Input
                      required
                      placeholder="Popescu"
                      value={formData.lastName}
                      onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                      className="rounded-none border-[#F1E8DA] focus:border-[#7FA34A] focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase text-[#6C665F] tracking-wide">Email de serviciu *</label>
                  <Input
                    required
                    type="email"
                    placeholder="ion@compania.ro"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="rounded-none border-[#F1E8DA] focus:border-[#7FA34A] focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase text-[#6C665F] tracking-wide">Companie *</label>
                    <Input
                      required
                      placeholder="Acme SRL"
                      value={formData.company}
                      onChange={(e) => setFormData({...formData, company: e.target.value})}
                      className="rounded-none border-[#F1E8DA] focus:border-[#7FA34A] focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase text-[#6C665F] tracking-wide">Industrie</label>
                    <select
                      className="flex h-11 w-full rounded-none border border-[#F1E8DA] bg-white px-4 py-2 text-sm text-[#3B352F] focus:outline-none focus:border-[#7FA34A] focus:ring-2 focus:ring-[#7FA34A]/20 transition-all duration-200 hover:border-[#F7B44A]/60"
                      value={formData.industry}
                      onChange={(e) => setFormData({...formData, industry: e.target.value})}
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
                  <label className="text-xs font-bold uppercase text-[#6C665F] tracking-wide">Cu ce te putem ajuta?</label>
                  <Textarea
                    placeholder="Spune-ne despre obiectivele tale..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="rounded-none border-[#F1E8DA] focus:border-[#7FA34A] focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-12 text-sm font-bold rounded-none border border-[#3B352F] bg-[#3B352F] hover:bg-black text-white"
                >
                  {loading ? (
                    <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Se trimite...</>
                  ) : "Trimite mesajul →"}
                </Button>

                <p className="text-[11px] text-[#6C665F] text-center mt-4">
                  Prin trimiterea acestui formular, ești de acord cu{" "}
                  <a href="/gdpr" className="underline hover:text-[#7FA34A] transition-colors">
                    Politica de Confidențialitate (GDPR)
                  </a>.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

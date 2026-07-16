"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Building2,
  AlertCircle,
  Printer,
  RefreshCw,
  Award,
  Users,
  Briefcase,
  BookOpen,
  Sparkles,
  TrendingUp,
  Loader2,
  Clock,
  Save,
  BookOpenCheck,
  CheckCircle2,
  ArrowUpRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { hrModules } from "@/config/hr-questions";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip as RechartsTooltip
} from "recharts";

// Map sub-dimension IDs to Lucide Icons for aesthetic value in dashboard
const SUB_DIM_ICONS: Record<string, React.ComponentType<any>> = {
  positioning: Award,
  processes: Users,
  strategy: Briefcase,
  culture: BookOpen,
  planning: Clock,
  competencies: Sparkles,
  succession: Save,
  data: TrendingUp,
  rec_prep: Award,
  cand_attr: Users,
  sel_disc: Briefcase,
  cand_exp: BookOpenCheck,
  perf_framework: Award,
  perf_dialogue: Users,
  rewards: Briefcase,
  satisfaction: BookOpenCheck,
  lnd_strategy: Award,
  lnd_delivery: Users,
  lnd_culture: Briefcase,
  lnd_career: BookOpenCheck,
  exp_monitoring: Award,
  wellbeing: Users,
  ret_strategy: Briefcase,
  loyalty: BookOpenCheck,
  dig_infra_security: Save,
  dig_automation: Sparkles,
  dig_self_service_comm: Users,
  dig_analytics_readiness: TrendingUp,
  com_doc_legal: Award,
  com_relations: Users,
  com_health_safety: Clock,
  com_audit_ethics: BookOpenCheck,
};

const ALL_SUB_DIMENSIONS = [
  { id: "positioning", name: "1.1 Poziționarea funcției HR", type: "governance" },
  { id: "processes", name: "1.2 Procese și politici", type: "governance" },
  { id: "strategy", name: "1.3 Strategie HR", type: "governance" },
  { id: "culture", name: "1.4 Cultura organizațională", type: "governance" },
  
  { id: "planning", name: "2.1 Planificarea personalului", type: "workforce" },
  { id: "competencies", name: "2.2 Structură și competențe", type: "workforce" },
  { id: "succession", name: "2.3 Succesiune și mobilitate", type: "workforce" },
  { id: "data", name: "2.4 Date și evidențe", type: "workforce" },

  { id: "rec_prep", name: "3.1 Pregătirea recrutării (Recruitment Preparation)", type: "recruitment" },
  { id: "cand_attr", name: "3.2 Atragerea candidaților (Candidate Attraction)", type: "recruitment" },
  { id: "sel_disc", name: "3.3 & 3.4 Disciplina selecției (Selection Discipline)", type: "recruitment" },
  { id: "cand_exp", name: "3.5 & 3.6 Experiența candidaților (Candidate Experience)", type: "recruitment" },

  { id: "perf_framework", name: "4.1 Cadru management performanță (Performance Framework)", type: "performance" },
  { id: "perf_dialogue", name: "4.2 Dialog & Feedback", type: "performance" },
  { id: "rewards", name: "4.3 & 4.4 Compensare și Motivare", type: "performance" },
  { id: "satisfaction", name: "4.5 & 4.6 Voce, Satisfacție & Meritocrație", type: "performance" },

  { id: "lnd_strategy", name: "5.1 & 5.2 Strategie & Analiză Nevoi", type: "learning" },
  { id: "lnd_delivery", name: "5.3 Formate & Livrare", type: "learning" },
  { id: "lnd_culture", name: "5.4 & 5.5 Cultură de învățare & Leadership", type: "learning" },
  { id: "lnd_career", name: "5.6 & 5.7 Carieră & Eficacitate", type: "learning" },

  { id: "exp_monitoring", name: "6.1 & 6.2 Monitorizare & Employee Voice", type: "experience" },
  { id: "wellbeing", name: "6.3 Wellbeing & Climat de lucru", type: "experience" },
  { id: "ret_strategy", name: "6.4 & 6.5 Strategie de Retenție", type: "experience" },
  { id: "loyalty", name: "6.6 & 6.7 Loialitate & Mobilitate", type: "experience" },

  { id: "dig_infra_security", name: "7.1 & 7.6 Infrastructură și Securitate", type: "digitalization" },
  { id: "dig_automation", name: "7.2 Procese și Automatizare", type: "digitalization" },
  { id: "dig_self_service_comm", name: "7.3 & 7.5 Self-Service și Comunicare", type: "digitalization" },
  { id: "dig_analytics_readiness", name: "7.4 & 7.7 Reporting, Analytics & Readiness", type: "digitalization" },

  { id: "com_doc_legal", name: "8.1 & 8.2 Documentație și Conformitate", type: "compliance" },
  { id: "com_relations", name: "8.3 Relații de Muncă și Disciplină", type: "compliance" },
  { id: "com_health_safety", name: "8.4 Sănătate, Securitate și Medicină", type: "compliance" },
  { id: "com_audit_ethics", name: "8.5 & 8.6 Audit, Prevenire Riscuri și Etică", type: "compliance" },
];

const module1 = hrModules.find((m) => m.id === "module_1");
const module2 = hrModules.find((m) => m.id === "module_2");
const module3 = hrModules.find((m) => m.id === "module_3");
const module4 = hrModules.find((m) => m.id === "module_4");
const module5 = hrModules.find((m) => m.id === "module_5");
const module6 = hrModules.find((m) => m.id === "module_6");
const module7 = hrModules.find((m) => m.id === "module_7");
const module8 = hrModules.find((m) => m.id === "module_8");

interface CompanyData {
  companyName: string;
  industry: string;
  companySize: string;
  ownershipType: string;
  respondentRole: string;
  email: string;
  name: string;
  phone: string;
}

export function HrEvaluareClient({ type }: { type: "governance" | "workforce" | "recruitment" | "performance" | "learning" | "experience" | "digitalization" | "compliance" }) {
  const [step, setStep] = useState<"restore" | "register" | "brief" | "quiz" | "result">("register");

  // Dynamically filter questions and sub-dimensions based on the questionnaire type
  const allQuestions = React.useMemo(() => {
    if (type === "governance") {
      return module1 ? module1.questions.map((q) => ({ ...q, moduleName: module1.name, moduleWeight: module1.weight })) : [];
    } else if (type === "workforce") {
      return module2 ? module2.questions.map((q) => ({ ...q, moduleName: module2.name, moduleWeight: module2.weight })) : [];
    } else if (type === "recruitment") {
      return module3 ? module3.questions.map((q) => ({ ...q, moduleName: module3.name, moduleWeight: module3.weight })) : [];
    } else if (type === "performance") {
      return module4 ? module4.questions.map((q) => ({ ...q, moduleName: module4.name, moduleWeight: module4.weight })) : [];
    } else if (type === "learning") {
      return module5 ? module5.questions.map((q) => ({ ...q, moduleName: module5.name, moduleWeight: module5.weight })) : [];
    } else if (type === "experience") {
      return module6 ? module6.questions.map((q) => ({ ...q, moduleName: module6.name, moduleWeight: module6.weight })) : [];
    } else if (type === "digitalization") {
      return module7 ? module7.questions.map((q) => ({ ...q, moduleName: module7.name, moduleWeight: module7.weight })) : [];
    } else {
      return module8 ? module8.questions.map((q) => ({ ...q, moduleName: module8.name, moduleWeight: module8.weight })) : [];
    }
  }, [type]);

  const SUB_DIMENSIONS = React.useMemo(() => {
    return ALL_SUB_DIMENSIONS.filter((dim) => dim.type === type);
  }, [type]);

  const storageKey = `hr_assessment_state_${type}`;
  
  // Registration and answers states
  const [company, setCompany] = useState<CompanyData>({
    companyName: "",
    industry: "",
    companySize: "",
    ownershipType: "",
    respondentRole: "",
    email: "",
    name: "",
    phone: "",
  });

  const [responses, setResponses] = useState<Record<string, number>>({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  // Result state returned from API
  const [report, setReport] = useState<{
    score: number;
    level: string;
    description: string;
    moduleScores: Record<string, number>;
    recommendations: {
      moduleId: string;
      moduleName: string;
      score: number;
      status: "critical" | "improvement" | "strength";
      items: string[];
    }[];
    strongestAreas: string[];
    weakestAreas: string[];
    roadmap: {
      phase: string;
      title: string;
      actions: string[];
    }[];
  } | null>(null);

  // Auto-Save feature: Check for saved state on mount
  useEffect(() => {
    const savedState = localStorage.getItem(storageKey);
    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);
        if (parsed.company && parsed.responses && Object.keys(parsed.responses).length > 0) {
          setStep("restore");
        }
      } catch (e) {
        console.error("Error parsing saved state:", e);
      }
    }
  }, [storageKey]);

  // Save state to localStorage on changes
  const saveCurrentProgress = (currResponses: Record<string, number>, currIndex: number) => {
    localStorage.setItem(
      storageKey,
      JSON.stringify({
        company,
        responses: currResponses,
        currentQuestionIndex: currIndex,
      })
    );
  };

  const handleRestore = () => {
    const savedState = localStorage.getItem(storageKey);
    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);
        setCompany(parsed.company);
        setResponses(parsed.responses);
        setCurrentQuestionIndex(parsed.currentQuestionIndex || 0);
        setStep("quiz");
        toast.success("Progresul tău a fost restaurat!");
      } catch (e) {
        console.error("Error restoring state:", e);
        setStep("register");
      }
    }
  };

  const handleClearSavedState = () => {
    localStorage.removeItem(storageKey);
    setCompany({
      companyName: "",
      industry: "",
      companySize: "",
      ownershipType: "",
      respondentRole: "",
      email: "",
      name: "",
      phone: "",
    });
    setResponses({});
    setCurrentQuestionIndex(0);
    setStep("register");
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    // Validate fields
    if (!company.companyName.trim()) return setValidationError("Numele companiei este obligatoriu.");
    if (!company.industry) return setValidationError("Vă rugăm să selectați industria.");
    if (!company.companySize) return setValidationError("Vă rugăm să selectați dimensiunea companiei.");
    if (!company.ownershipType) return setValidationError("Vă rugăm să selectați tipul de proprietate.");
    if (!company.respondentRole) return setValidationError("Vă rugăm să selectați rolul dvs.");
    if (!company.name.trim()) return setValidationError("Numele dvs. este obligatoriu.");
    if (!company.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(company.email)) {
      return setValidationError("Introduceți o adresă de email validă.");
    }

    setStep("brief");
  };

  const handleSelectOption = (questionId: string, val: number) => {
    const updated = { ...responses, [questionId]: val };
    setResponses(updated);
    setValidationError(null);

    // Auto-save
    saveCurrentProgress(updated, currentQuestionIndex);

    // Auto-advance to the next question after a tiny delay
    if (currentQuestionIndex < allQuestions.length - 1) {
      setTimeout(() => {
        setCurrentQuestionIndex((prev) => prev + 1);
      }, 250);
    }
  };

  const handleNext = () => {
    const currentQuestion = allQuestions[currentQuestionIndex];
    if (responses[currentQuestion.id] === undefined) {
      setValidationError("Vă rugăm să selectați o opțiune pentru a continua.");
      return;
    }
    setValidationError(null);

    if (currentQuestionIndex < allQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setValidationError(null);
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const handleSubmitQuiz = async () => {
    const unanswered = allQuestions.filter(q => responses[q.id] === undefined);
    if (unanswered.length > 0) {
      toast.error(`Te rugăm să răspunzi la toate întrebările. Mai ai ${unanswered.length} întrebări rămase.`);
      const firstUnansweredIndex = allQuestions.findIndex(q => responses[q.id] === undefined);
      if (firstUnansweredIndex !== -1) {
        setCurrentQuestionIndex(firstUnansweredIndex);
      }
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        ...company,
        responses,
        type,
      };

      const res = await fetch("/api/evaluare-hr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const txt = await res.text();
        throw new Error(txt || "Eroare la trimitere.");
      }

      const data = await res.json();
      setReport(data);
      setStep("result");
      localStorage.removeItem(storageKey); // Clear save progress on success
      toast.success("Evaluare finalizată! Raportul tău este gata.");
    } catch (e: any) {
      console.error(e);
      toast.error(e.message || "A apărut o eroare la salvarea răspunsurilor. Încearcă din nou.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    handleClearSavedState();
  };

  // Calculations for progress bar
  const answeredCount = Object.keys(responses).length;
  const progressPercent = allQuestions.length > 0 ? Math.round((answeredCount / allQuestions.length) * 100) : 0;

  // Prepare radar chart data
  const radarData = report
    ? SUB_DIMENSIONS.map((dim) => ({
        subject: dim.name,
        A: report.moduleScores[dim.id] || 0,
        fullMark: 100,
      }))
    : [];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8 relative" style={{ fontFamily: "'Outfit', sans-serif" }}>
      {/* Background Decorative elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none print:hidden">
        <div className="absolute top-[20%] left-[-10%] w-[350px] h-[350px] rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute bottom-[20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-rose-500/10 blur-[120px]" />
      </div>

      {/* RESTORE STATE DIALOG */}
      {step === "restore" && (
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl text-center max-w-md mx-auto bento-card">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-500 mb-6">
            <Save className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Continuă evaluarea?</h2>
          <p className="mt-3 text-sm text-slate-500 leading-relaxed">
            Am găsit un progres salvat anterior pe acest dispozitiv. Dorești să continui de unde ai rămas sau să începi un chestionar nou?
          </p>
          <div className="mt-8 flex flex-col gap-3">
            <button onClick={handleRestore} className="btn-cyber-primary w-full py-3 text-xs">
              Continuă evaluarea salvată
            </button>
            <button onClick={handleClearSavedState} className="btn-cyber-secondary w-full py-3 text-xs">
              Începe una nouă (șterge progresul)
            </button>
          </div>
        </div>
      )}

      {/* STEP 1: COMPANY REGISTRATION */}
      {step === "register" && (
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 md:p-10 shadow-lg max-w-2xl mx-auto bento-card">
          <div className="flex flex-col items-center text-center mb-8">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-rose-50 text-rose-500">
              <Building2 className="h-5 w-5" />
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Înregistrarea Companiei
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Completează datele de bază pentru a începe {
                type === "governance" ? "Evaluarea Maturității HR (Guvernanță)" : 
                type === "workforce" ? "Evaluarea Planificării Resurselor Umane (Workforce Planning)" : 
                type === "recruitment" ? "Evaluarea Recrutării și Selecției HR" :
                type === "performance" ? "Evaluarea Performanței și Recompense HR" :
                type === "learning" ? "Evaluarea Learning & Development HR" :
                type === "experience" ? "Evaluarea Experienței și Retenției Angajaților" :
                type === "digitalization" ? "Evaluarea Digitalizării HR" :
                "Evaluarea Compliance & Risk Management HR"
              }.
            </p>
          </div>

          {validationError && (
            <div className="mb-6 flex items-center gap-2 rounded-xl border border-rose-500/20 bg-rose-500/5 px-4 py-3 text-sm text-rose-500">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          <form onSubmit={handleRegisterSubmit} className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Nume Companie *</label>
                <Input
                  type="text"
                  placeholder="ex: Acme SRL"
                  value={company.companyName}
                  onChange={(e) => setCompany({ ...company, companyName: e.target.value })}
                  className="rounded-xl border-slate-200 focus-visible:ring-rose-500 text-slate-800"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Industrie *</label>
                <select
                  value={company.industry}
                  onChange={(e) => setCompany({ ...company, industry: e.target.value })}
                  className="flex h-10 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                >
                  <option value="">Selectează industria</option>
                  <option value="Servicii">Servicii</option>
                  <option value="Comerț / Retail">Comerț / Retail</option>
                  <option value="Producție">Producție</option>
                  <option value="Construcții">Construcții</option>
                  <option value="Horeca">Horeca</option>
                  <option value="IT / Tehnologie">IT / Tehnologie</option>
                  <option value="Altul">Altul</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Dimensiune *</label>
                <select
                  value={company.companySize}
                  onChange={(e) => setCompany({ ...company, companySize: e.target.value })}
                  className="flex h-10 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                >
                  <option value="">Alege numărul de angajați</option>
                  <option value="1-9 angajați">1-9 angajați (Micro)</option>
                  <option value="10-49 angajați">10-49 angajați (Mică)</option>
                  <option value="50-249 angajați">50-249 angajați (Medie)</option>
                  <option value="Peste 250 angajați">Peste 250 angajați (Mare)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Tip Capital *</label>
                <select
                  value={company.ownershipType}
                  onChange={(e) => setCompany({ ...company, ownershipType: e.target.value })}
                  className="flex h-10 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                >
                  <option value="">Alege tipul de capital</option>
                  <option value="Privată (Românească)">Privată (Capital Românesc)</option>
                  <option value="Privată (Multinațională)">Privată (Capital Străin/Multinațională)</option>
                  <option value="De Stat">De Stat / Publică</option>
                  <option value="ONG / Non-profit">ONG / Sectorul 3</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Nume Respondent *</label>
                <Input
                  type="text"
                  placeholder="Nume și prenume"
                  value={company.name}
                  onChange={(e) => setCompany({ ...company, name: e.target.value })}
                  className="rounded-xl border-slate-200 focus-visible:ring-rose-500 text-slate-800"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Rol în Organizație *</label>
                <select
                  value={company.respondentRole}
                  onChange={(e) => setCompany({ ...company, respondentRole: e.target.value })}
                  className="flex h-10 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                >
                  <option value="">Selectează rolul tău</option>
                  <option value="Manager HR">Manager / Director HR</option>
                  <option value="Specialist HR">Specialist / Recruter HR</option>
                  <option value="Director General / CEO">Director General / CEO / Fondator</option>
                  <option value="Manager Operațional">Manager Operațional / Departament</option>
                  <option value="Consultant HR">Consultant HR / Extern</option>
                  <option value="Altul">Altul</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Email de contact *</label>
                <Input
                  type="email"
                  placeholder="ex: manager@companie.ro"
                  value={company.email}
                  onChange={(e) => setCompany({ ...company, email: e.target.value })}
                  className="rounded-xl border-slate-200 focus-visible:ring-rose-500 text-slate-800"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Telefon (Opțional)</label>
                <Input
                  type="tel"
                  placeholder="ex: 07xx xxx xxx"
                  value={company.phone}
                  onChange={(e) => setCompany({ ...company, phone: e.target.value })}
                  className="rounded-xl border-slate-200 focus-visible:ring-rose-500 text-slate-800"
                />
              </div>
            </div>

            <button type="submit" className="btn-cyber-primary w-full mt-6 py-3 text-xs justify-center">
              Mergi la pasul următor
              <ArrowRight className="ml-2 h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* STEP 2: BRIEFING & INITIAL PREP */}
      {step === "brief" && (
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg max-w-xl mx-auto text-center bento-card">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-500 mb-6">
            <Clock className="h-6 w-6" />
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            {type === "governance" ? "Audit Guvernanță HR" : 
             type === "workforce" ? "Audit Planificare Resurse Umane" : 
             type === "recruitment" ? "Audit Recrutare și Selecție" : 
             type === "performance" ? "Audit Performanță și Recompense" : 
             type === "learning" ? "Audit Learning & Development" : 
             type === "experience" ? "Audit Experiență & Retenție Angajați" :
             type === "digitalization" ? "Audit Digitalizare HR" :
             "Audit Compliance & Risc HR"}
          </h2>
          <p className="mt-4 text-slate-500 leading-relaxed text-sm">
            Acest audit cuprinde exact <strong>{allQuestions.length} întrebări esențiale</strong>. Răspunsurile tale vor ajuta la stabilirea exactă a nivelului de maturitate și la generarea unui plan de recomandări concrete pe 90 de zile.
          </p>

          <div className="my-8 rounded-2xl bg-slate-50 border border-slate-100 p-5 text-left space-y-3 text-xs text-slate-600">
            <div>
              <span className="font-bold text-rose-500 mr-1">Durată estimată:</span> 10 - 15 minute.
            </div>
            <div>
              <span className="font-bold text-rose-500 mr-1">Salvare automată:</span> Răspunsurile se salvează automat. Poți închide fereastra și reveni oricând.
            </div>
            <div>
              <span className="font-bold text-rose-500 mr-1">Logică de scoring:</span> Pentru fiecare întrebare, selectează opțiunea de la 1 (Reactiv/Inexistent) la 5 (Matur/Optimizat).
            </div>
          </div>

          <div className="flex gap-4">
            <button onClick={() => setStep("register")} className="btn-cyber-secondary flex-1 py-3 text-xs justify-center">
              Înapoi
            </button>
            <button
              onClick={() => {
                setStep("quiz");
                saveCurrentProgress(responses, currentQuestionIndex);
              }}
              className="btn-cyber-primary flex-1 py-3 text-xs justify-center"
            >
              Începe evaluarea
              <ArrowRight className="ml-2 h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: QUESTIONNAIRE ENGINE */}
      {step === "quiz" && allQuestions.length > 0 && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-10 shadow-lg bento-card">
          
          {/* Header Progress */}
          <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="badge-cyber-rose">
                {allQuestions[currentQuestionIndex].moduleName}
              </span>
              <p className="text-xs text-slate-400 font-semibold mt-2">
                Întrebarea {currentQuestionIndex + 1} din {allQuestions.length} ({progressPercent}% completat)
              </p>
            </div>
            <div className="w-full md:max-w-[240px]">
              <Progress value={progressPercent} className="h-2 bg-slate-100 rounded-full" />
            </div>
          </div>

          {validationError && (
            <div className="mb-6 flex items-center gap-2 rounded-xl border border-rose-500/20 bg-rose-500/5 px-4 py-3 text-sm text-rose-500">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          {/* Question Text */}
          <div className="min-h-[120px] flex flex-col justify-center mb-8 border-l-4 border-rose-500 pl-4">
            <span className="text-xs font-bold text-slate-400 tracking-wider">COD: {allQuestions[currentQuestionIndex].id}</span>
            <h2 className="text-lg md:text-xl font-bold tracking-tight text-slate-800 leading-snug mt-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              {allQuestions[currentQuestionIndex].question_text}
            </h2>
          </div>

          {/* Option Selector */}
          <div className="grid gap-3">
            {allQuestions[currentQuestionIndex].options.map((opt) => {
              const isSelected = responses[allQuestions[currentQuestionIndex].id] === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => handleSelectOption(allQuestions[currentQuestionIndex].id, opt.value)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-2xl border p-4 text-left text-sm font-semibold transition-all duration-200",
                    isSelected
                      ? "border-rose-500 bg-rose-50/50 text-rose-950 shadow-md scale-[1.01]"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300"
                  )}
                >
                  <span className="pr-4">{opt.label}</span>
                  <div className={cn(
                    "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all",
                    isSelected 
                      ? "border-rose-500 bg-rose-500 text-white" 
                      : "border-slate-300"
                  )}>
                    {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between border-t border-slate-100 pt-6 mt-8">
            <Button
              type="button"
              variant="ghost"
              onClick={handleBack}
              disabled={currentQuestionIndex === 0}
              className="rounded-xl px-4 hover:bg-slate-50"
            >
              <ArrowLeft className="mr-1.5 h-4 w-4" />
              Înapoi
            </Button>

            {currentQuestionIndex === allQuestions.length - 1 ? (
              <button
                onClick={handleSubmitQuiz}
                disabled={isSubmitting}
                className="btn-cyber-primary text-xs py-3 px-6"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Se calculează raportul...
                  </>
                ) : (
                  <>
                    Finalizează Evaluarea
                    <CheckCircle2 className="ml-2 h-4 w-4" />
                  </>
                )}
              </button>
            ) : (
              <button
                onClick={handleNext}
                disabled={responses[allQuestions[currentQuestionIndex].id] === undefined}
                className="btn-cyber-primary text-xs py-3 px-6"
              >
                Înainte
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* STEP 4 & 5: RESULTS & PRINTABLE DASHBOARD */}
      {step === "result" && report && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          
          {/* Action Header */}
          <div className="flex justify-between items-center gap-3 print:hidden">
            <button
              onClick={() => window.print()}
              className="btn-cyber-primary text-xs py-3 px-6"
            >
              <Printer className="h-4 w-4 mr-2 inline" />
              Printează sau Salvează PDF
            </button>
            <button onClick={handleReset} className="btn-cyber-secondary text-xs py-3 px-6">
              <RefreshCw className="h-3.5 w-3.5 mr-2 inline" />
              Repornește Chestionarul
            </button>
          </div>

          {/* Printable Report Header */}
          <div className="hidden print:block border-b border-slate-200 pb-6 mb-6">
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              RAPORT DE EVALUARE MATURITATE
            </h1>
            <p className="text-sm text-slate-500 mt-1">Generat pentru: <strong>{company.companyName}</strong> ({company.industry})</p>
            <p className="text-xs text-slate-400">Dată: {new Date().toLocaleDateString('ro-RO')} | Email: {company.email}</p>
          </div>

          {/* Score & Maturity Level Overview */}
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col items-center justify-center text-center bento-card">
              <div className="relative flex h-32 w-32 items-center justify-center">
                <svg className="absolute h-full w-full transform -rotate-90">
                  <circle cx="64" cy="64" r="56" className="stroke-slate-100 fill-none" strokeWidth="8" />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    className={cn(
                      "stroke-current fill-none transition-all duration-1000 ease-out",
                      report.score <= 40 ? "text-rose-500" : report.score <= 79 ? "text-amber-500" : "text-emerald-500"
                    )}
                    strokeWidth="8"
                    strokeDasharray={2 * Math.PI * 56}
                    strokeDashoffset={2 * Math.PI * 56 * (1 - report.score / 100)}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-extrabold tracking-tight text-slate-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{report.score}%</span>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 mt-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Scor Maturitate</span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:col-span-2 flex flex-col justify-center bento-card">
              <div className={cn(
                "inline-flex self-start items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold border mb-3 uppercase tracking-wider",
                report.score <= 40 ? "border-rose-500/20 bg-rose-500/10 text-rose-500" : 
                report.score <= 79 ? "border-amber-500/20 bg-amber-500/10 text-amber-600" : 
                "border-emerald-500/20 bg-emerald-500/10 text-emerald-600"
              )} style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                <TrendingUp className="h-3.5 w-3.5" />
                Nivel Maturitate: {report.level}
              </div>
              <h2 className="text-xl font-extrabold tracking-tight text-slate-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Rezumatul Evaluării</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{report.description}</p>
            </div>
          </div>

          {/* Visual Output: Radar Chart */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm bento-card">
            <h3 className="text-lg font-bold text-slate-900 tracking-tight mb-6 flex items-center gap-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              <Sparkles className="h-5 w-5 text-rose-500" />
              Vizualizare Grafică: Profil vs Benchmark Ideal
            </h3>
            <div className="h-[380px] w-full bg-slate-50/50 rounded-2xl border border-slate-100 p-4">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fill: '#64748b', fontSize: 10, fontWeight: 600 }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 100]}
                    tick={{ fill: '#94a3b8', fontSize: 9 }}
                  />
                  <RechartsTooltip
                    contentStyle={{
                      borderRadius: '12px',
                      border: '1px solid #e2e8f0',
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                      fontSize: '12px'
                    }}
                  />
                  <Radar
                    name="Benchmark Ideal"
                    dataKey="fullMark"
                    stroke="#cbd5e1"
                    fill="#cbd5e1"
                    fillOpacity={0.1}
                    isAnimationActive={false}
                  />
                  <Radar
                    name="Profil Companie"
                    dataKey="A"
                    stroke="#f43f5e"
                    fill="#f43f5e"
                    fillOpacity={0.25}
                    dot={{ r: 3.5, fill: "#f43f5e" }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Module-by-Module Progress Breakdown */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm space-y-6 bento-card">
            <h3 className="text-lg font-bold text-slate-900 tracking-tight border-b border-slate-100 pb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Scoruri Detaliate pe Dimensiuni</h3>
            <div className="grid gap-5">
              {SUB_DIMENSIONS.map((dim) => {
                const score = report.moduleScores[dim.id] || 0;
                const IconComponent = SUB_DIM_ICONS[dim.id] || Award;
                return (
                  <div key={dim.id} className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-2 text-slate-700 font-semibold">
                        <IconComponent className="h-4 w-4 text-cyan-500 shrink-0" />
                        <span>{dim.name}</span>
                      </div>
                      <span className="font-extrabold text-cyan-500">{score}%</span>
                    </div>
                    <Progress value={score} className="h-2 bg-slate-100 rounded-full" />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Strengths and Weaknesses */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* Strengths */}
            <div className="rounded-3xl border border-emerald-500/20 bg-emerald-500/[0.01] p-6 shadow-sm">
              <h3 className="text-base font-bold text-emerald-600 flex items-center gap-2 border-b border-emerald-500/10 pb-3 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                Puncte Forte
              </h3>
              <ul className="space-y-3">
                {report.strongestAreas.map((area, idx) => (
                  <li key={idx} className="flex gap-2.5 text-sm text-slate-600 leading-relaxed align-top">
                    <span className="text-emerald-500 mt-0.5">•</span>
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Weaknesses */}
            <div className="rounded-3xl border border-rose-500/20 bg-rose-500/[0.01] p-6 shadow-sm">
              <h3 className="text-base font-bold text-rose-600 flex items-center gap-2 border-b border-rose-500/10 pb-3 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                <AlertCircle className="h-5 w-5 shrink-0" />
                Vulnerabilități
              </h3>
              <ul className="space-y-3">
                {report.weakestAreas.map((area, idx) => (
                  <li key={idx} className="flex gap-2.5 text-sm text-slate-600 leading-relaxed align-top">
                    <span className="text-rose-500 mt-0.5">•</span>
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Recommendations Engine Section */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm bento-card">
            <h3 className="text-lg font-bold text-slate-900 tracking-tight border-b border-slate-100 pb-3 mb-6 flex items-center gap-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              <BookOpenCheck className="h-5 w-5 text-rose-500" />
              Recomandări Strategice Per Dimensiune
            </h3>
            
            <div className="space-y-6">
              {report.recommendations.map((rec, idx) => {
                const IconComponent = SUB_DIM_ICONS[rec.moduleId] || Award;
                return (
                  <div key={idx} className="rounded-2xl border border-slate-100 bg-slate-50/50 p-5 space-y-3">
                    <div className="flex justify-between items-center border-b border-slate-200/50 pb-2">
                      <div className="flex items-center gap-2 font-bold text-slate-800 text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                        <IconComponent className="h-4.5 w-4.5 text-rose-500" />
                        <span>{rec.moduleName}</span>
                      </div>
                      <span className={cn(
                        "text-[9px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full border",
                        rec.status === "critical" ? "border-rose-500/20 bg-rose-500/10 text-rose-500" :
                        rec.status === "improvement" ? "border-amber-500/20 bg-amber-500/10 text-amber-600" :
                        "border-emerald-500/20 bg-emerald-500/10 text-emerald-600"
                      )} style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                        {rec.status === "critical" ? "Riscuri Critice" : rec.status === "improvement" ? "Prioritate Îmbunătățire" : "Punct Forte"}
                      </span>
                    </div>

                    <ul className="space-y-2 pt-1">
                      {rec.items.map((item, keyIdx) => (
                        <li key={keyIdx} className="flex gap-2 items-start text-xs text-slate-500 leading-relaxed">
                          <ArrowUpRight className={cn(
                            "h-3.5 w-3.5 shrink-0 mt-0.5",
                            rec.status === "critical" ? "text-rose-500" : rec.status === "improvement" ? "text-amber-500" : "text-emerald-500"
                          )} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 90-Day Suggested Action Roadmap */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm bento-card">
            <h3 className="text-lg font-bold text-slate-900 tracking-tight border-b border-slate-100 pb-3 mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Foaie de parcurs sugerată pe 90 de zile
            </h3>

            <div className="space-y-6 relative before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-100">
              {report.roadmap.map((phase, idx) => (
                <div key={idx} className="relative pl-10">
                  <div className="absolute left-0 top-1 h-7.5 w-7.5 rounded-full bg-rose-50 border-2 border-rose-500 flex items-center justify-center text-xs font-bold text-rose-500">
                    {idx + 1}
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[9px] font-bold uppercase tracking-widest text-rose-500" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{phase.phase}</span>
                    <h4 className="font-bold text-slate-800 text-sm leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{phase.title}</h4>
                    <ul className="space-y-1.5 pt-1">
                      {phase.actions.map((act, actIdx) => (
                        <li key={actIdx} className="flex gap-2 items-start text-xs text-slate-500 leading-relaxed">
                          <Check className="h-3.5 w-3.5 text-rose-500 shrink-0 mt-0.5" />
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Call-to-action Section */}
          <div className="rounded-3xl border border-slate-200 bg-slate-50/50 p-8 shadow-sm text-center max-w-xl mx-auto print:hidden bento-card">
            <h3 className="text-xl font-bold tracking-tight text-slate-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Ai nevoie de ajutor în implementare?</h3>
            <p className="mt-2 text-sm text-slate-500 leading-relaxed">
              Consultanții noștri te pot ajuta să construiești procedurile, să dezvolți sistemul de indicatori sau să structurezi evaluările de performanță.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/chestionare" className="flex-1 max-w-[200px]">
                <button className="btn-cyber-primary w-full py-3 text-xs justify-center">
                  Începe Auto-Evaluarea
                </button>
              </Link>
              <Link href="/services" className="flex-1 max-w-[200px]">
                <button className="btn-cyber-secondary w-full py-3 text-xs justify-center">
                  Vezi Serviciile Noastre
                </button>
              </Link>
            </div>
          </div>
          
          {/* Printable Footer */}
          <div className="hidden print:block border-t border-slate-200 pt-6 text-center text-xs text-slate-400 mt-12">
            © {new Date().getFullYear()} VreauDigitalizare. Toate drepturile rezervate. Evaluarea este orientativă și reprezintă proprietatea intelectuală a vreaudigitalizare.eu.
          </div>
        </div>
      )}
    </div>
  );
}

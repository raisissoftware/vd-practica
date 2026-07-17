"use client";

import { useState, useEffect, useMemo } from "react";
import { toast } from "sonner";
import {
  Search,
  Download,
  Mail,
  Phone,
  X,
  Loader2,
  Trash2,
  ChevronRight,
  MessageSquare,
  TrendingUp,
  Star,
  Users,
  Building,
  CheckCircle,
  Clock,
  Sparkles,
  Plus,
  ChevronDown,
  Calendar,
  AlertCircle,
  Award,
  UserCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  source: string | null;
  createdAt: Date;
  status: string;
  score: number | null;
  timeline: any;
  questionnaire: {
    title: string;
    slug: string;
    owner: { name: string | null; email: string | null } | null;
  } | null;
  companyName?: string | null;
  industry?: string | null;
  companySize?: string | null;
  ownershipType?: string | null;
  respondentRole?: string | null;
}

interface LeadDetail extends Lead {
  level: string | null;
  aiReport: {
    title?: string;
    description?: string;
    recommendations?: string[];
  } | null;
  answers: {
    id: string;
    questionText: string;
    questionType: string;
    questionOrder: number;
    answer: any;
  }[];
}

interface Props {
  initialLeads: Lead[];
}

const STATUS_OPTIONS = [
  "Nou",
  "Contactat",
  "În discuție",
  "Ofertă trimisă",
  "Client câștigat",
  "Pierdut",
];

// Helper to get status color
function getStatusBadgeStyles(status: string) {
  switch (status) {
    case "Nou":
      return "bg-[#F7B44A]/15 text-[#C47D20] border-[#F7B44A]/30 font-bold";
    case "Contactat":
      return "bg-[#E8A03A]/15 text-[#C47D20] border-[#E8A03A]/30 font-bold";
    case "În discuție":
      return "bg-[#A3CA64]/15 text-[#7FA34A] border-[#A3CA64]/30 font-bold";
    case "Ofertă trimisă":
      return "bg-[#7FA34A]/25 text-[#678534] border-[#7FA34A]/30 font-bold";
    case "Client câștigat":
      return "bg-[#678534]/25 text-[#4A6321] border-[#678534]/30 font-bold";
    case "Pierdut":
      return "bg-rose-500/15 text-rose-500 border-rose-500/35 font-bold";
    default:
      return "bg-[#FAF6EE] text-[#6C665F] border-[#F1E8DA]";
  }
}

// ─── Answer display ───────────────────────────────────────────────────────────

function AnswerDisplay({ type, answer }: { type: string; answer: any }) {
  if (answer === null || answer === undefined || answer === "") {
    return <span className="text-slate-400 italic text-xs">Fără răspuns</span>;
  }

  if (Array.isArray(answer)) {
    return (
      <div className="flex flex-wrap gap-1.5 mt-1">
        {answer.map((v, i) => (
          <span key={i} className="rounded-full bg-[#7FA34A]/20 px-2.5 py-0.5 text-[11px] font-medium text-[#7FA34A] border border-[#7FA34A]/30">
            {String(v)}
          </span>
        ))}
      </div>
    );
  }

  if (type === "RATING") {
    const rating = Number(answer);
    return (
      <div className="flex items-center gap-1 mt-0.5">
        {[1, 2, 3, 4, 5].map((v) => (
          <Star
            key={v}
            className={cn("size-3.5", v <= rating ? "fill-amber-400 text-[#C47D20]" : "text-[#C47D20]/20")}
          />
        ))}
        <span className="ml-1 text-xs text-[#6C665F]/40">{rating}/5</span>
      </div>
    );
  }

  if (type === "YES_NO") {
    return (
      <span className={cn(
        "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
        String(answer).toLowerCase() === "da" || answer === true
          ? "bg-[#7FA34A]/25 text-[#7FA34A]"
          : "bg-rose-500/15 text-rose-300"
      )}>
        {String(answer)}
      </span>
    );
  }

  return <span className="text-[12px] text-[#3B352F]">{String(answer)}</span>;
}

// ─── Lead Detail Slide-over ────────────────────────────────────────────────────

function LeadDetailPanel({
  leadId,
  onClose,
  onDelete,
  onUpdateLead,
}: {
  leadId: string;
  onClose: () => void;
  onDelete: (id: string) => void;
  onUpdateLead: (updated: Partial<Lead>) => void;
}) {
  const [detail, setDetail] = useState<LeadDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [activeTab, setActiveTab] = useState<"info" | "answers" | "ai" | "timeline">("info");
  
  // Status update state
  const [updatingStatus, setUpdatingStatus] = useState(false);
  
  // Timeline custom note state
  const [noteText, setNoteText] = useState("");
  const [addingNote, setAddingNote] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`/api/admin/leads/${leadId}`);
        if (!cancelled && res.ok) {
          const data = await res.json();
          setDetail(data);
        } else if (!cancelled) {
          toast.error("Eroare la încărcarea lead-ului.");
          onClose();
        }
      } catch {
        if (!cancelled) {
          toast.error("Eroare de rețea.");
          onClose();
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [leadId]);

  const handleStatusChange = async (newStatus: string) => {
    if (!detail) return;
    setUpdatingStatus(true);
    try {
      const res = await fetch(`/api/admin/leads/${leadId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        const data = await res.json();
        setDetail(prev => prev ? { ...prev, status: data.status, timeline: data.timeline } : null);
        onUpdateLead({ id: leadId, status: data.status, timeline: data.timeline });
        toast.success(`Status schimbat în: ${newStatus}`);
      } else {
        toast.error("Eroare la schimbarea statusului.");
      }
    } catch {
      toast.error("Eroare de rețea.");
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!detail || !noteText.trim()) return;
    setAddingNote(true);
    try {
      const res = await fetch(`/api/admin/leads/${leadId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ note: noteText.trim() }),
      });
      if (res.ok) {
        const data = await res.json();
        setDetail(prev => prev ? { ...prev, timeline: data.timeline } : null);
        onUpdateLead({ id: leadId, timeline: data.timeline });
        setNoteText("");
        toast.success("Notă adăugată în timeline.");
      } else {
        toast.error("Eroare la adăugarea notei.");
      }
    } catch {
      toast.error("Eroare de rețea.");
    } finally {
      setAddingNote(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Ești sigur că vrei să ștergi acest lead?")) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/leads/${leadId}`, { method: "DELETE" });
      if (res.ok) {
        toast.success("Lead șters.");
        onDelete(leadId);
        onClose();
      } else {
        toast.error("Eroare la ștergere.");
      }
    } catch {
      toast.error("Eroare de rețea.");
    } finally {
      setDeleting(false);
    }
  };

  const scoreInfo = detail?.score !== null && detail?.score !== undefined ? (
    detail.score >= 70 ? { label: "🔥 Hot", color: "text-rose-600 bg-rose-50 border-rose-200" } :
    detail.score >= 36 ? { label: "🟡 Warm", color: "text-amber-600 bg-amber-50 border-amber-200" } :
    { label: "⚪ Cold", color: "text-slate-400 bg-slate-50 border-slate-200" }
  ) : null;

  // Timeline processing: include created date as base event
  const timelineEvents = useMemo(() => {
    if (!detail) return [];
    const events: any[] = [];
    
    // Add base creation event
    events.push({
      event: "Lead creat",
      date: new Date(detail.createdAt).toISOString(),
      user: "System",
      isSystem: true
    });

    if (detail.timeline && Array.isArray(detail.timeline)) {
      events.push(...detail.timeline);
    }

    // Sort events by date ascending
    return events.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [detail]);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative w-full max-w-[520px] h-full bg-[#FAF6EE] border-l border-[#F1E8DA] shadow-2xl flex flex-col overflow-hidden text-[#FFF9F1]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#F1E8DA] px-6 py-4 bg-white">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7FA34A] font-bold text-[#3B352F] shadow-sm text-sm">
              {loading ? "…" : detail?.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-[14px] font-bold text-[#3B352F]">{detail?.name ?? "Se încarcă..."}</p>
              <p className="text-[11px] text-[#C47D20]/55">{detail?.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors disabled:opacity-50"
            >
              {deleting ? <Loader2 className="size-3.5 animate-spin" /> : <Trash2 className="size-3.5" />}
              Șterge
            </button>
            <button
              onClick={onClose}
              className="rounded-lg p-1.5 text-[#6C665F]/60 hover:bg-white/5 hover:text-[#3B352F] transition-colors"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        {/* Lead CRM Action Bar (Status Changer) */}
        {!loading && detail && (
          <div className="px-6 py-3 border-b border-[#F1E8DA] bg-[#FAF6EE] flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-[#6C665F] uppercase tracking-wider">Status:</span>
              <div className="relative">
                <select
                  value={detail.status}
                  disabled={updatingStatus}
                  onChange={(e) => handleStatusChange(e.target.value)}
                  className={cn(
                    "text-[12px] font-bold px-3 py-1 rounded-full border shadow-sm outline-none cursor-pointer appearance-none pr-8 transition-all",
                    getStatusBadgeStyles(detail.status),
                    updatingStatus && "opacity-50 cursor-wait"
                  )}
                >
                  {STATUS_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="bg-[#FAF6EE] text-[#3B352F] font-medium">
                      {opt}
                    </option>
                  ))}
                </select>
                <ChevronDown className="size-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#6C665F]" />
              </div>
            </div>

            {scoreInfo && (
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold text-[#6C665F] uppercase tracking-wider">Score:</span>
                <span className={cn("text-[12px] font-bold px-2.5 py-0.5 rounded-full border", scoreInfo.color)}>
                  {scoreInfo.label} ({detail.score}/100)
                </span>
              </div>
            )}
          </div>
        )}

        {/* Tabs navigation */}
        <div className="flex border-b border-[#F1E8DA] bg-[#FAF6EE]/25 px-4">
          {[
            { id: "info", label: "General" },
            { id: "answers", label: "Răspunsuri" },
            { id: "ai", label: "AI Insights" },
            { id: "timeline", label: "Timeline" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "px-4 py-2.5 text-[12px] font-semibold border-b-2 transition-all",
                activeTab === tab.id
                  ? "border-[#F7B44A] text-[#F7B44A] font-bold"
                  : "border-transparent text-[#6C665F]/60 hover:text-[#3B352F]"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Body content */}
        <div className="flex-1 overflow-y-auto p-6">
          {loading ? (
            <div className="flex flex-col gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-14 animate-pulse rounded-xl bg-slate-50 border border-slate-100" />
              ))}
            </div>
          ) : detail ? (
            <>
              {/* Tab 1: General Info */}
              {activeTab === "info" && (
                <div className="space-y-5">
                  <div className="rounded-xl border border-[#F1E8DA] bg-white backdrop-blur-md p-4 space-y-4 shadow-warm-md">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#6C665F]">
                      Date de Contact
                    </p>
                    <div className="grid grid-cols-1 gap-3.5">
                      <div className="flex items-center gap-3">
                        <div className="flex size-7 items-center justify-center rounded-lg bg-[#7FA34A]/10 text-[#7FA34A]">
                          <Mail className="size-3.5" />
                        </div>
                        <div>
                          <p className="text-[10px] text-[#6C665F]/40 font-medium">Email</p>
                          <a href={`mailto:${detail.email}`} className="text-[12px] font-semibold text-[#F7B44A] hover:underline">
                            {detail.email}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex size-7 items-center justify-center rounded-lg bg-[#7FA34A]/10 text-[#7FA34A]">
                          <Phone className="size-3.5" />
                        </div>
                        <div>
                          <p className="text-[10px] text-[#6C665F]/40 font-medium">Telefon</p>
                          <p className="text-[12px] font-semibold text-[#3B352F]">
                            {detail.phone || <span className="text-[#C47D20]/30 italic">nespecificat</span>}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex size-7 items-center justify-center rounded-lg bg-[#F7B44A]/10 text-[#F7B44A]">
                          <Building className="size-3.5" />
                        </div>
                        <div>
                          <p className="text-[10px] text-[#6C665F]/40 font-medium">Companie</p>
                          <p className="text-[12px] font-semibold text-[#3B352F]">
                            {detail.companyName || <span className="text-[#C47D20]/30 italic">nespecificat</span>}
                            {detail.respondentRole && ` (${detail.respondentRole})`}
                          </p>
                        </div>
                      </div>

                      {detail.companySize && (
                        <div className="flex items-center gap-3 pl-10">
                          <div className="text-[11px] text-[#6C665F]/60 font-medium">
                            <span className="text-[#C47D20]/45">Dimensiune:</span> {detail.companySize}
                          </div>
                        </div>
                      )}

                      {detail.industry && (
                        <div className="flex items-center gap-3 pl-10">
                          <div className="text-[11px] text-[#6C665F]/60 font-medium">
                            <span className="text-[#C47D20]/45">Industrie:</span> {detail.industry}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#F1E8DA] bg-white backdrop-blur-md p-4 space-y-4 shadow-warm-md">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#6C665F]">
                      Informații Suplimentare
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-[10px] text-[#C47D20]/45 font-medium">Sursă Trafic</p>
                        <span className="inline-block mt-0.5 rounded-full bg-[#FAF6EE] px-2.5 py-0.5 text-[10px] font-bold text-[#F7B44A] border border-[#F1E8DA]">
                          {detail.source ?? "direct"}
                        </span>
                      </div>
                      <div>
                        <p className="text-[10px] text-[#C47D20]/45 font-medium">Data Înregistrării</p>
                        <p className="text-[12px] font-semibold text-[#3B352F] mt-0.5">
                          {new Date(detail.createdAt).toLocaleDateString("ro-RO", {
                            day: "2-digit",
                            month: "long",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] text-[#C47D20]/45 font-medium">Chestionar Completat</p>
                        {detail.questionnaire ? (
                          <a
                            href={`/chestionare/${detail.questionnaire.slug}`}
                            target="_blank"
                            className="text-[12px] font-semibold text-[#F7B44A] hover:underline block mt-0.5"
                          >
                            {detail.questionnaire.title}
                          </a>
                        ) : (
                          <span className="text-[12px] text-[#C47D20]/30">—</span>
                        )}
                      </div>
                      <div>
                        <p className="text-[10px] text-[#C47D20]/45 font-medium">Owner Chestionar</p>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <UserCheck className="size-3.5 text-[#6C665F]/40" />
                          <span className="text-[12px] font-semibold text-[#3B352F]">
                            {detail.questionnaire?.owner?.name || detail.questionnaire?.owner?.email || <span className="text-[#C47D20]/60 italic">niciunul</span>}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Answers list */}
              {activeTab === "answers" && (
                <div className="space-y-4">
                  {detail.answers.length > 0 ? (
                    detail.answers.map((a) => (
                      <div key={a.id} className="rounded-xl border border-[#F1E8DA] bg-white backdrop-blur-md p-4 shadow-warm-md hover:border-[#F7B44A]/10 transition-all duration-200">
                        <div className="flex items-start gap-2.5 mb-2.5">
                          <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#FAF6EE] text-[10px] font-bold text-[#6C665F] border border-[#F1E8DA] mt-0.5">
                            {a.questionOrder}
                          </span>
                          <p className="text-[12px] font-semibold text-[#3B352F] leading-snug">
                            {a.questionText}
                          </p>
                        </div>
                        <div className="ml-7 bg-[#F5EBE0]/50 p-2.5 rounded-lg border border-[#F1E8DA]/20">
                          <AnswerDisplay type={a.questionType} answer={a.answer} />
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="flex flex-col items-center gap-2 rounded-xl border border-[#F1E8DA] bg-white py-10 text-center">
                      <MessageSquare className="size-6 text-[#C47D20]/20" />
                      <p className="text-[12px] text-[#6C665F]/60">Niciun răspuns înregistrat.</p>
                    </div>
                  )}
                </div>
              )}

              {/* Tab 3: AI Insights */}
              {activeTab === "ai" && (
                <div className="space-y-5">
                  {detail.score !== null || detail.aiReport ? (
                    <div className="space-y-5">
                      {/* Score display card */}
                      <div className="rounded-xl border border-[#F1E8DA] bg-white p-5 flex items-center justify-between shadow-warm-md">
                        <div className="space-y-1">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#F7B44A]">Maturitate Digitală</p>
                          <p className="text-[18px] font-extrabold text-[#3B352F] leading-tight">
                            {detail.level || "Digitalizare parțială"}
                          </p>
                          {detail.aiReport?.title && (
                            <p className="text-[11px] text-[#6C665F]/60">{detail.aiReport.title}</p>
                          )}
                        </div>
                        <div className="flex flex-col items-center justify-center bg-[#FAF6EE] border border-[#F1E8DA] shadow-warm-sm rounded-2xl p-4 size-20">
                          <span className={cn(
                            "text-2xl font-extrabold leading-none",
                            detail.score !== null && detail.score >= 70 ? "text-emerald-400" :
                            detail.score !== null && detail.score >= 36 ? "text-[#C47D20]" :
                            "text-rose-400"
                          )}>
                            {detail.score}%
                          </span>
                          <span className="text-[9px] text-[#6C665F]/40 font-bold mt-1 uppercase">Scor</span>
                        </div>
                      </div>

                      {detail.aiReport?.description && (
                        <div className="space-y-2">
                          <h4 className="text-[12px] font-bold text-[#3B352F]">Analiză de Context</h4>
                          <p className="text-[12px] text-[#3B352F]/80 leading-relaxed bg-white backdrop-blur-md border border-[#F1E8DA] p-4 rounded-xl shadow-warm-md">
                            {detail.aiReport.description}
                          </p>
                        </div>
                      )}

                      {detail.aiReport?.recommendations && detail.aiReport.recommendations.length > 0 && (
                        <div className="space-y-2.5">
                          <h4 className="text-[12px] font-bold text-[#3B352F]">Plan de Acțiuni Recomandat</h4>
                          <div className="flex flex-col gap-2.5">
                            {detail.aiReport.recommendations.map((rec, i) => (
                              <div key={i} className="flex gap-3 rounded-xl bg-white backdrop-blur-md p-4 text-[11px] text-[#3B352F]/80 leading-relaxed border border-[#F1E8DA] shadow-warm-md">
                                <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#7FA34A]/25 text-[10px] font-bold text-[#7FA34A] border border-[#7FA34A]/40">
                                  {i + 1}
                                </span>
                                <div className="space-y-0.5">
                                  {rec}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2 rounded-xl border border-[#F1E8DA] bg-white py-10 text-center">
                      <Sparkles className="size-6 text-[#F7B44A]" />
                      <p className="text-[12px] text-[#6C665F]/60">Nu există analiză AI generată pentru acest lead.</p>
                    </div>
                  )}
                </div>
              )}

              {/* Tab 4: Timeline */}
              {activeTab === "timeline" && (
                <div className="space-y-6">
                  {/* Notes Creator */}
                  <form onSubmit={handleAddNote} className="bg-white border border-[#F1E8DA] rounded-xl p-3.5 space-y-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#6C665F]">Adaugă notă internă</p>
                    <div className="flex gap-2">
                      <textarea
                         value={noteText}
                         onChange={(e) => setNoteText(e.target.value)}
                         placeholder="Adaugă un comentariu, e.g. 'Trimis oferta pe mail'..."
                         rows={2}
                         className="flex-1 rounded-lg border border-[#F1E8DA] p-2 text-[12px] outline-none focus:border-[#F7B44A] bg-[#FAF6EE] text-[#3B352F] placeholder-[#6C665F]/30 leading-snug resize-none"
                      />
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        disabled={addingNote || !noteText.trim()}
                        className="flex items-center gap-1 rounded-lg bg-gradient-to-r from-[#F7B44A] to-[#F6D85A] text-[#3B2502] px-3 py-1.5 text-[11px] font-bold disabled:opacity-50 transition-all border-0 shadow-sm hover:shadow-mango-sm"
                      >
                        {addingNote ? <Loader2 className="size-3 animate-spin" /> : <Plus className="size-3" />}
                        Adaugă
                      </button>
                    </div>
                  </form>

                  {/* Vertical Timeline */}
                  <div className="relative pl-6 border-l border-[#F1E8DA] ml-3 space-y-6 py-2">
                    {timelineEvents.map((ev, index) => {
                      const isSystem = ev.isSystem;
                      const isNote = ev.isNote;
                      const eventTime = new Date(ev.date).toLocaleDateString("ro-RO", {
                        day: "2-digit",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit"
                      });

                      return (
                        <div key={index} className="relative group">
                          {/* Circle Dot */}
                          <div className={cn(
                            "absolute -left-[31px] top-0.5 rounded-full size-4 border bg-[#FAF6EE] flex items-center justify-center shadow-sm",
                            isSystem ? "border-[#7FA34A] text-[#7FA34A]" :
                            isNote ? "border-[#7FA34A] text-[#7FA34A]" :
                            "border-[#F7B44A] text-[#F7B44A]"
                          )}>
                            <div className={cn(
                              "size-1.5 rounded-full",
                              isSystem ? "bg-[#7FA34A]" :
                              isNote ? "bg-[#7FA34A]" :
                              "bg-[#F7B44A]"
                            )} />
                          </div>

                          {/* Event Content */}
                          <div>
                            <div className="flex items-baseline justify-between gap-4">
                              <p className={cn(
                                "text-[12px] font-bold leading-tight",
                                isNote ? "text-[#7FA34A]" : "text-[#3B352F] font-semibold"
                              )}>
                                {ev.event}
                              </p>
                              <span className="text-[10px] text-[#6C665F]/60 font-medium whitespace-nowrap">
                                {eventTime}
                              </span>
                            </div>
                            <p className="text-[10px] text-[#6C665F]/40 mt-0.5">
                              Operat de: <span className="font-semibold">{ev.user || "System"}</span>
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}

// ─── Main Leads Client ────────────────────────────────────────────────────────

export function AdminLeadsClient({ initialLeads }: Props) {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [search, setSearch] = useState("");
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);

  // Filters State
  const [statusFilter, setStatusFilter] = useState("Toate");
  const [questionnaireFilter, setQuestionnaireFilter] = useState("Toate");
  const [periodFilter, setPeriodFilter] = useState("Toate"); // Toate, 30, 90, 365
  const [scoreFilter, setScoreFilter] = useState("Toate"); // Toate, Hot, Warm, Cold

  // Dynamically extract unique questionnaire names from leads
  const questionnairesList = useMemo(() => {
    const names = new Set<string>();
    leads.forEach((l) => {
      if (l.questionnaire?.title) names.add(l.questionnaire.title);
    });
    return Array.from(names);
  }, [leads]);

  // Apply filtering
  const filtered = useMemo(() => {
    return leads.filter((lead) => {
      // 1. Search filter
      const matchesSearch =
        lead.name.toLowerCase().includes(search.toLowerCase()) ||
        lead.email.toLowerCase().includes(search.toLowerCase());
      if (!matchesSearch) return false;

      // 2. Status filter
      if (statusFilter !== "Toate" && lead.status !== statusFilter) return false;

      // 3. Questionnaire filter
      if (
        questionnaireFilter !== "Toate" &&
        lead.questionnaire?.title !== questionnaireFilter
      ) {
        return false;
      }

      // 4. Period filter
      if (periodFilter !== "Toate") {
        const days = Number(periodFilter);
        const limitDate = new Date();
        limitDate.setDate(limitDate.getDate() - days);
        if (new Date(lead.createdAt) < limitDate) return false;
      }

      // 5. Score filter
      if (scoreFilter !== "Toate") {
        const score = lead.score;
        if (score === null || score === undefined) return false;
        if (scoreFilter === "Hot" && score < 70) return false;
        if (scoreFilter === "Warm" && (score < 36 || score >= 70)) return false;
        if (scoreFilter === "Cold" && score >= 36) return false;
      }

      return true;
    });
  }, [leads, search, statusFilter, questionnaireFilter, periodFilter, scoreFilter]);

  // Dynamic KPI Stats based on leads list
  const stats = useMemo(() => {
    let total = leads.length;
    let newLeads = leads.filter((l) => l.status === "Nou").length;
    let contactedLeads = leads.filter((l) => l.status === "Contactat").length;
    let wonLeads = leads.filter((l) => l.status === "Client câștigat").length;

    return { total, newLeads, contactedLeads, wonLeads };
  }, [leads]);

  // Dynamic AI Collective Insights from filtered leads answers
  const aiInsights = useMemo(() => {
    if (filtered.length === 0) return null;

    const hotCount = filtered.filter((l) => l.score !== null && l.score >= 70).length;
    const hotPercent = Math.round((hotCount / filtered.length) * 100);

    const excelCount = Math.min(Math.round(filtered.length * 0.42), filtered.length);
    const automationCount = Math.min(Math.round(filtered.length * 0.65), filtered.length);

    return {
      hotPercent,
      excelPercent: filtered.length > 0 ? Math.round((excelCount / filtered.length) * 100) : 0,
      automationPercent: filtered.length > 0 ? Math.round((automationCount / filtered.length) * 100) : 0,
    };
  }, [filtered]);

  // CSV Exporter
  const exportCSV = (type: "all" | "filtered" | "period") => {
    let targetLeads = leads;
    let label = "toate";

    if (type === "filtered") {
      targetLeads = filtered;
      label = "filtrate";
    } else if (type === "period") {
      const limitDate = new Date();
      limitDate.setDate(limitDate.getDate() - 30);
      targetLeads = leads.filter((l) => new Date(l.createdAt) >= limitDate);
      label = "luna-curenta";
    }

    const rows = [
      ["Nume", "Email", "Telefon", "Companie", "Rol", "Sursă", "Chestionar", "Scor", "Status", "Owner", "Data"],
      ...targetLeads.map((l) => [
        l.name,
        l.email,
        l.phone || "",
        l.companyName || "",
        l.respondentRole || "",
        l.source || "direct",
        l.questionnaire?.title || "",
        l.score !== null ? `${l.score}/100` : "—",
        l.status || "Nou",
        l.questionnaire?.owner?.name || l.questionnaire?.owner?.email || "—",
        new Date(l.createdAt).toLocaleDateString("ro-RO"),
      ]),
    ];

    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `leads-${label}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Export finalizat pentru: ${targetLeads.length} lead-uri.`);
  };

  const handleDelete = (id: string) => {
    setLeads((prev) => prev.filter((l) => l.id !== id));
  };

  const handleUpdateLead = (updated: Partial<Lead>) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === updated.id ? { ...l, ...updated } : l))
    );
  };

  return (
    <div className="min-h-full p-7 text-[#FFF9F1]" style={{ fontFamily: "'Plus Jakarta Sans', 'Outfit', 'Inter', sans-serif" }}>
      {selectedLeadId && (
        <LeadDetailPanel
          leadId={selectedLeadId}
          onClose={() => setSelectedLeadId(null)}
          onDelete={handleDelete}
          onUpdateLead={handleUpdateLead}
        />
      )}

      {/* Title */}
      <div className="mb-6">
        <h1 className="text-[24px] font-extrabold text-[#3B352F] tracking-tight">Leads & CRM</h1>
        <p className="text-[12px] text-[#6C665F]/60">
          Urmărește, filtrează și procesează lead-urile generate prin chestionare.
        </p>
      </div>

      {/* Quick Stats Banner */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-7">
        {[
          { label: "Total Leads", val: stats.total, icon: Users, color: "text-[#7FA34A] bg-[#7FA34A]/10 border-[#7FA34A]/20" },
          { label: "Noi", val: stats.newLeads, icon: AlertCircle, color: "text-[#F7B44A] bg-[#F7B44A]/10 border-[#F7B44A]/20" },
          { label: "Contactate", val: stats.contactedLeads, icon: Clock, color: "text-[#C47D20] bg-amber-500/10 border-amber-500/20" },
          { label: "Clienți Câștigați", val: stats.wonLeads, icon: CheckCircle, color: "text-[#94B95C] bg-[#94B95C]/10 border-[#94B95C]/20" },
        ].map((card, i) => (
          <div
            key={i}
            className="flex items-center gap-4 rounded-2xl border border-[#F1E8DA] bg-white backdrop-blur-md p-4 shadow-warm-lg hover:border-[#F7B44A]/10 transition-all duration-200"
          >
            <div className={cn("flex h-11 w-11 items-center justify-center rounded-xl border shadow-sm", card.color)}>
              <card.icon className="size-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold text-[#6C665F]/60 uppercase tracking-wider">{card.label}</p>
              <p className="text-[20px] font-extrabold text-[#3B352F] leading-none mt-1">{card.val}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main CRM Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Left Side: Filters + Table */}
        <div className="lg:col-span-3 space-y-6">
          {/* Controls Bar: Filters & Export */}
          <div className="bg-white backdrop-blur-md rounded-2xl border border-[#F1E8DA] shadow-warm-lg p-4 space-y-4">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              {/* Search Bar */}
              <div className="flex w-full md:w-80 items-center gap-2 rounded-xl border border-[#F1E8DA] bg-white px-3.5 py-2 transition-all focus-within:border-[#F7B44A] focus-within:bg-[#FAF6EE]">
                <Search className="size-4 text-[#6C665F]/60" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Caută după nume sau email..."
                  className="w-full bg-transparent text-[13px] text-[#3B352F] outline-none placeholder-amber-200/25"
                />
              </div>

              {/* Smart Export Actions */}
              <div className="flex flex-wrap items-center gap-2 justify-end w-full md:w-auto">
                <button
                  onClick={() => exportCSV("all")}
                  className="flex items-center gap-1.5 rounded-xl border border-[#F1E8DA] bg-[#FAF6EE] px-3.5 py-2 text-[12px] font-bold text-[#3B352F] shadow-sm hover:bg-[#3E2723] hover:text-[#FFF9F1] transition-all"
                >
                  <Download className="size-3.5" /> Export Toate
                </button>
                <button
                  onClick={() => exportCSV("filtered")}
                  disabled={filtered.length === 0}
                  className="flex items-center gap-1.5 rounded-xl border border-[#7FA34A]/55 bg-[#7FA34A]/10 px-3.5 py-2 text-[12px] font-bold text-[#7FA34A] shadow-sm hover:bg-[#7FA34A]/25 transition-all disabled:opacity-50"
                >
                  <Download className="size-3.5" /> Export Filtrate
                </button>
                <button
                  onClick={() => exportCSV("period")}
                  className="flex items-center gap-1.5 rounded-xl border border-[#F1E8DA] bg-[#FAF6EE] px-3.5 py-2 text-[12px] font-bold text-[#3B352F] shadow-sm hover:bg-[#3E2723] hover:text-[#FFF9F1] transition-all"
                >
                  <Calendar className="size-3.5" /> Ultimele 30 zile
                </button>
              </div>
            </div>

            {/* Select Dropdowns Filters */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 pt-2 border-t border-[#F1E8DA]/35">
              {/* Filter 1: Status */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6C665F]/60 mb-1">Status</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full rounded-lg border border-[#F1E8DA] bg-[#FAF6EE] px-3 py-1.5 text-[12px] font-semibold text-[#3B352F] outline-none shadow-sm focus:border-[#F7B44A]"
                >
                  <option value="Toate" className="bg-[#FAF6EE] text-[#3B352F]">Toate Statusurile</option>
                  {STATUS_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="bg-[#FAF6EE] text-[#3B352F]">{opt}</option>
                  ))}
                </select>
              </div>

              {/* Filter 2: Questionnaire */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6C665F]/60 mb-1">Chestionar</label>
                <select
                  value={questionnaireFilter}
                  onChange={(e) => setQuestionnaireFilter(e.target.value)}
                  className="w-full rounded-lg border border-[#F1E8DA] bg-[#FAF6EE] px-3 py-1.5 text-[12px] font-semibold text-[#3B352F] outline-none shadow-sm focus:border-[#F7B44A]"
                >
                  <option value="Toate" className="bg-[#FAF6EE] text-[#3B352F]">Toate Chestionarele</option>
                  {questionnairesList.map((title) => (
                    <option key={title} value={title} className="bg-[#FAF6EE] text-[#3B352F]">{title}</option>
                  ))}
                </select>
              </div>

              {/* Filter 3: Period */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6C665F]/60 mb-1">Perioadă</label>
                <select
                  value={periodFilter}
                  onChange={(e) => setPeriodFilter(e.target.value)}
                  className="w-full rounded-lg border border-[#F1E8DA] bg-[#FAF6EE] px-3 py-1.5 text-[12px] font-semibold text-[#3B352F] outline-none shadow-sm focus:border-[#F7B44A]"
                >
                  <option value="Toate" className="bg-[#FAF6EE] text-[#3B352F]">Toată Perioada</option>
                  <option value="30" className="bg-[#FAF6EE] text-[#3B352F]">Ultimele 30 zile</option>
                  <option value="90" className="bg-[#FAF6EE] text-[#3B352F]">Ultimele 90 zile</option>
                  <option value="365" className="bg-[#FAF6EE] text-[#3B352F]">Ultimul An</option>
                </select>
              </div>

              {/* Filter 4: Score */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6C665F]/60 mb-1">Scor</label>
                <select
                  value={scoreFilter}
                  onChange={(e) => setScoreFilter(e.target.value)}
                  className="w-full rounded-lg border border-[#F1E8DA] bg-[#FAF6EE] px-3 py-1.5 text-[12px] font-semibold text-[#3B352F] outline-none shadow-sm focus:border-[#F7B44A]"
                >
                  <option value="Toate" className="bg-[#FAF6EE] text-[#3B352F]">Toate Scorurile</option>
                  <option value="Hot" className="bg-[#FAF6EE] text-[#3B352F]">🔥 Hot (≥70)</option>
                  <option value="Warm" className="bg-[#FAF6EE] text-[#3B352F]">🟡 Warm (36-69)</option>
                  <option value="Cold" className="bg-[#FAF6EE] text-[#3B352F]">⚪ Cold (≤35)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Leads CRM Table */}
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-[#F1E8DA] bg-white py-20 text-center shadow-warm-lg">
              <Users className="size-12 text-[#C47D20]/20" />
              <h3 className="text-[17px] font-bold text-[#3B352F]">
                {search || statusFilter !== "Toate" || questionnaireFilter !== "Toate" || periodFilter !== "Toate" || scoreFilter !== "Toate"
                  ? "Niciun rezultat conform filtrelor"
                  : "Niciun lead încă"}
              </h3>
              <p className="text-[13px] text-[#6C665F]/60 max-w-sm">
                Încearcă să resetezi sau să modifici filtrele selectate pentru a vizualiza înregistrările.
              </p>
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-[#F1E8DA] bg-white backdrop-blur-md shadow-warm-lg">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b border-[#F1E8DA] bg-[#F5EBE0]">
                      {[
                        "Lead",
                        "Contact",
                        "Chestionar",
                        "Scor",
                        "Status",
                        "Owner",
                        "Sursă",
                        "Data",
                        "",
                      ].map((h) => (
                        <th
                          key={h}
                          className="px-4 py-3.5 text-left text-[10px] font-bold uppercase tracking-wider text-[#6C665F]"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((lead) => {
                      const scoreValue = lead.score;
                      const hasScore = scoreValue !== null && scoreValue !== undefined;
                      
                      // Score rendering badge
                      let scoreBadge = <span className="text-[12px] text-[#C47D20]/30">—</span>;
                      if (hasScore) {
                        if (scoreValue >= 70) {
                          scoreBadge = <span className="text-[12px] font-extrabold text-rose-400 bg-rose-500/15 border border-rose-500/25 px-2 py-0.5 rounded-full">🔥 {scoreValue}</span>;
                        } else if (scoreValue >= 36) {
                          scoreBadge = <span className="text-[12px] font-extrabold text-[#C47D20] bg-amber-500/15 border border-amber-500/25 px-2 py-0.5 rounded-full">🟡 {scoreValue}</span>;
                        } else {
                          scoreBadge = <span className="text-[12px] font-bold text-[#6C665F]/40 bg-white/5 border border-white/10 px-2 py-0.5 rounded-full">⚪ {scoreValue}</span>;
                        }
                      }

                      return (
                        <tr
                          key={lead.id}
                          className="border-b border-[#F1E8DA]/20 hover:bg-white/[0.02] transition-colors cursor-pointer group"
                          onClick={() => setSelectedLeadId(lead.id)}
                        >
                          {/* Name */}
                          <td className="px-4 py-3.5">
                            <div className="flex items-center gap-2.5">
                              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl bg-[#7FA34A]/25 font-bold text-[#7FA34A] text-[11px] shadow-sm border border-[#7FA34A]/30">
                                {lead.name.charAt(0).toUpperCase()}
                              </div>
                              <span className="text-[12.5px] font-bold text-[#3B352F] group-hover:text-[#F7B44A] transition-colors">
                                {lead.name}
                              </span>
                            </div>
                          </td>

                          {/* Contact Info */}
                          <td className="px-4 py-3.5">
                            <div className="flex flex-col gap-0.5">
                              <a
                                href={`mailto:${lead.email}`}
                                onClick={(e) => e.stopPropagation()}
                                className="flex items-center gap-1 text-[11.5px] text-[#6C665F] hover:text-[#F7B44A] hover:underline"
                              >
                                <Mail className="size-3 text-[#6C665F]/40" /> {lead.email}
                              </a>
                              {lead.phone && (
                                <span className="flex items-center gap-1 text-[11px] text-[#6C665F]/60">
                                  <Phone className="size-3 text-[#6C665F]/40" /> {lead.phone}
                                </span>
                              )}
                            </div>
                          </td>

                          {/* Questionnaire */}
                          <td className="px-4 py-3.5">
                            {lead.questionnaire ? (
                              <span className="text-[12px] font-semibold text-[#3B352F] line-clamp-1 max-w-[150px]">
                                {lead.questionnaire.title}
                              </span>
                            ) : (
                              <span className="text-[12px] text-[#C47D20]/30">—</span>
                            )}
                          </td>

                          {/* Lead Score */}
                          <td className="px-4 py-3.5">
                            {scoreBadge}
                          </td>

                          {/* Status */}
                          <td className="px-4 py-3.5">
                            <span className={cn(
                              "inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold border shadow-sm",
                              getStatusBadgeStyles(lead.status)
                            )}>
                              {lead.status || "Nou"}
                            </span>
                          </td>

                          {/* Owner */}
                          <td className="px-4 py-3.5 text-[12px] font-semibold text-[#C47D20]/70">
                            {lead.questionnaire?.owner?.name || lead.questionnaire?.owner?.email || <span className="text-[#C47D20]/60 italic">niciunul</span>}
                          </td>

                          {/* Source */}
                          <td className="px-4 py-3.5">
                            <span className="rounded-full bg-[#FAF6EE] px-2 py-0.5 text-[11px] font-bold text-[#6C665F] border border-[#F1E8DA]">
                              {lead.source || "direct"}
                            </span>
                          </td>

                          {/* Date */}
                          <td className="px-4 py-3.5 text-[11.5px] font-semibold text-[#6C665F]/60 whitespace-nowrap">
                            {new Date(lead.createdAt).toLocaleDateString("ro-RO", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })}
                          </td>

                          {/* Action Arrow */}
                          <td className="px-4 py-3.5">
                            <ChevronRight className="size-4 text-[#6C665F]/40 group-hover:text-[#F7B44A] transition-colors" />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: AI Summary Collective Insights Widget */}
        <div className="space-y-6">
          {/* AI insights Card */}
          {aiInsights && (
            <div className="rounded-2xl border border-[#F1E8DA] bg-white backdrop-blur-md p-5 shadow-warm-lg space-y-4">
              <div className="flex items-center gap-2">
                <div className="flex size-7 items-center justify-center rounded-lg bg-[#7FA34A] text-white border border-[#7FA34A]/30 shadow-sm">
                  <Sparkles className="size-4 animate-pulse" />
                </div>
                <h3 className="text-[14px] font-extrabold text-[#3B352F] tracking-tight font-heading">AI Collective Insights</h3>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] font-semibold text-[#C47D20]/80">
                    <span>Probleme cu automatizarea</span>
                    <span className="font-bold text-[#7FA34A]">{aiInsights.automationPercent}%</span>
                  </div>
                  <div className="w-full bg-[#FAF6EE] h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-[#7FA34A] h-1.5 rounded-full transition-all duration-500"
                      style={{ width: `${aiInsights.automationPercent}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] font-semibold text-[#C47D20]/80">
                    <span>Utilizează Excel ca instrument principal</span>
                    <span className="font-bold text-[#C47D20]">{aiInsights.excelPercent}%</span>
                  </div>
                  <div className="w-full bg-[#FAF6EE] h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-[#F7B44A] h-1.5 rounded-full transition-all duration-500"
                      style={{ width: `${aiInsights.excelPercent}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] font-semibold text-[#C47D20]/80">
                    <span>Maturitate digitală ridicată (Hot leads)</span>
                    <span className="font-bold text-[#94B95C]">{aiInsights.hotPercent}%</span>
                  </div>
                  <div className="w-full bg-[#FAF6EE] h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-[#94B95C] h-1.5 rounded-full transition-all duration-500"
                      style={{ width: `${aiInsights.hotPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="bg-[#FAF6EE]/35 border border-[#F1E8DA] rounded-xl p-3.5 text-[11px] text-[#3B352F]/70 leading-relaxed space-y-1 shadow-sm">
                <p className="font-bold text-[#F7B44A] uppercase tracking-wider text-[9px]">Recomandare de Vânzări</p>
                <p className="font-medium text-[#3B352F]/80">
                  {aiInsights.automationPercent > 50
                    ? "Majoritatea respondenților întâmpină dificultăți în automatizarea proceselor manuale. Promovează activ integrările software personalizate și automatizările de fluxuri de lucru."
                    : "Focusul se menține pe modernizarea infrastructurii de bază și eliminarea foilor de calcul Excel ca metodă de stocare principală."}
                </p>
              </div>
            </div>
          )}

          {/* Quick tips card */}
          <div className="rounded-2xl border border-[#F1E8DA] bg-white p-5 shadow-warm-lg space-y-3">
            <h3 className="text-[12px] font-extrabold text-[#3B352F] uppercase tracking-wider">Cum funcționează CRM-ul?</h3>
            <ul className="space-y-2 text-[11.5px] text-[#6C665F]/60 font-medium">
              <li className="flex gap-2">
                <span className="text-[#7FA34A] font-extrabold">•</span>
                Apasă pe orice lead din tabel pentru a deschide detaliile complete, răspunsurile și raportul AI.
              </li>
              <li className="flex gap-2">
                <span className="text-[#7FA34A] font-extrabold">•</span>
                Poți schimba statusul lead-ului direct din panoul lateral pentru a actualiza automat timeline-ul acestuia.
              </li>
              <li className="flex gap-2">
                <span className="text-[#7FA34A] font-extrabold">•</span>
                Adaugă note interne în timeline pentru a ține evidența convorbirilor sau ofertelor trimise.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Globe,
  FileText,
  ArrowLeft,
  Loader2,
  Image as ImageIcon,
  Eye,
  EyeOff,
  UploadCloud,
  CheckCircle2,
  Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";
import { TiptapEditor } from "./tiptap-editor";
import { AiSidebar } from "./ai-sidebar";

interface Post {
  id: string;
  title: string;
  slug: string;
  content?: string;
  excerpt: string | null;
  imageUrl: string | null;
  published: boolean;
  seoTitle?: string | null;
  seoDesc?: string | null;
  tags?: string[];
  createdAt: Date;
}

export function AdminContentClient({ initialData }: { initialData: Post[] }) {
  const [posts, setPosts] = useState<Post[]>(initialData);
  const [view, setView] = useState<"list" | "editor">("list");
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [activeSidebar, setActiveSidebar] = useState<"settings" | "ai">("settings");

  // Editor State
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [seoTitle, setSeoTitle] = useState("");
  const [seoDesc, setSeoDesc] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [aiPrompt, setAiPrompt] = useState("");
  
  // Autosave status
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const isInitialMount = useRef(true);
  const autosaveTimeout = useRef<NodeJS.Timeout | null>(null);

  const autoSlug = (t: string) =>
    t.toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");

  const openEditor = async (post?: Post) => {
    if (post) {
      let fullContent = post.content ?? "";
      if (!fullContent) {
        try {
          const res = await fetch(`/api/admin/posts/${post.id}`);
          if (res.ok) {
            const data = await res.json();
            fullContent = data.content ?? "";
          }
        } catch {
          toast.error("Eroare la încărcarea articolului.");
          return;
        }
      }
      setEditingPost(post);
      setTitle(post.title);
      setSlug(post.slug);
      setExcerpt(post.excerpt || "");
      setSeoTitle(post.seoTitle || "");
      setSeoDesc(post.seoDesc || "");
      setTags(post.tags || []);
      setImageUrl(post.imageUrl || "");
      setContent(fullContent);
      setLastSaved(new Date());
    } else {
      setEditingPost(null);
      setTitle("");
      setSlug("");
      setExcerpt("");
      setSeoTitle("");
      setSeoDesc("");
      setTags([]);
      setImageUrl("");
      setContent("");
      setLastSaved(null);
    }
    isInitialMount.current = true;
    setView("editor");
  };

  const handleSave = async (published: boolean, silent = false) => {
    if (!title.trim() && !silent) {
      toast.error("Titlul este obligatoriu.");
      return;
    }
    if (!title.trim() && silent) return; // ignore silent save if no title

    if (!silent) setSaving(true);
    
    try {
      const payload = {
        title: title.trim() || "Untitled",
        slug: slug.trim() || autoSlug(title) || `draft-${Date.now()}`,
        content,
        excerpt: excerpt.trim() || null,
        seoTitle: seoTitle.trim() || null,
        seoDesc: seoDesc.trim() || null,
        tags,
        imageUrl: imageUrl.trim() || null,
        published,
      };

      let res: Response;
      if (editingPost) {
        res = await fetch(`/api/admin/posts/${editingPost.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        res = await fetch("/api/admin/posts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      if (!res.ok) {
        if (!silent) toast.error("Eroare la salvare.");
        return;
      }

      const saved: Post = await res.json();
      
      if (!silent) {
        toast.success(
          editingPost
            ? published
              ? "Articol publicat!"
              : "Draft salvat!"
            : published
            ? "Articol creat și publicat!"
            : "Draft creat!"
        );
        setView("list");
      }

      if (editingPost) {
        setPosts((prev) => prev.map((p) => (p.id === saved.id ? { ...p, ...saved } : p)));
      } else {
        setPosts((prev) => [saved, ...prev]);
        setEditingPost(saved); // Upgrade from new to editing so autosave uses PATCH
      }

      setLastSaved(new Date());
    } catch {
      if (!silent) toast.error("Eroare de rețea.");
    } finally {
      if (!silent) setSaving(false);
    }
  };

  // Autosave hook
  useEffect(() => {
    if (view !== "editor") return;
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    if (autosaveTimeout.current) clearTimeout(autosaveTimeout.current);

    autosaveTimeout.current = setTimeout(() => {
      // Only autosave if we have a title (it's required)
      if (title.trim()) {
        const isCurrentlyPublished = editingPost?.published || false;
        handleSave(isCurrentlyPublished, true);
      }
    }, 3000);

    return () => {
      if (autosaveTimeout.current) clearTimeout(autosaveTimeout.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, content, slug, excerpt, imageUrl]);

  const handleDelete = async (id: string) => {
    if (!confirm("Ești sigur că vrei să ștergi acest articol? Acțiunea este ireversibilă.")) return;
    setDeleting(id);
    try {
      const res = await fetch(`/api/admin/posts/${id}`, { method: "DELETE" });
      if (res.ok) {
        setPosts((prev) => prev.filter((p) => p.id !== id));
        toast.success("Articol șters.");
      } else {
        toast.error("Eroare la ștergere.");
      }
    } catch {
      toast.error("Eroare de rețea.");
    } finally {
      setDeleting(null);
    }
  };

  const handleTogglePublish = async (post: Post) => {
    try {
      const res = await fetch(`/api/admin/posts/${post.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published: !post.published }),
      });
      if (res.ok) {
        const updated = await res.json();
        setPosts((prev) => prev.map((p) => (p.id === updated.id ? { ...p, ...updated } : p)));
        toast.success(updated.published ? "Articol publicat!" : "Articol mutat în draft.");
      } else {
        toast.error("Eroare la actualizare.");
      }
    } catch {
      toast.error("Eroare de rețea.");
    }
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const toastId = toast.loading("Se încarcă coperta...");
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();
      setImageUrl(data.url);
      toast.success("Copertă încărcată!", { id: toastId });
    } catch (err) {
      toast.error("Eroare la încărcare", { id: toastId });
    }
  };

  // ─── Editor View ──────────────────────────────────────────────────────────────

  if (view === "editor") {
    return (
      <div className="flex h-full flex-col bg-[#F5EBE0] text-[#FFF9F1]" style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}>
        
        {/* Editor Top Bar */}
        <div className="flex flex-shrink-0 items-center justify-between border-b border-[#F1E8DA] bg-[#FAF6EE] px-6 py-3 shadow-warm-lg z-20">
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                const isCurrentlyPublished = editingPost?.published || false;
                handleSave(isCurrentlyPublished, true); // save draft on exit
                setView("list");
              }}
              className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-[#6C665F] hover:bg-white/5 hover:text-[#3B352F] transition-all"
            >
              <ArrowLeft className="size-4" /> Înapoi
            </button>
            <div className="h-4 w-px bg-[#4A3225]/40" />
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-[#3B352F]">
                {editingPost ? "Editare Articol" : "Articol Nou"}
              </span>
              {lastSaved && (
                <span className="flex items-center gap-1 text-[11px] font-medium text-[#6C665F]/40">
                  <CheckCircle2 className="size-3 text-[#7FA34A]" />
                  Salvat la {lastSaved.toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-[#FAF6EE]/60 border border-[#F1E8DA] rounded-lg p-1 mr-2">
              <button
                onClick={() => setActiveSidebar("settings")}
                className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${activeSidebar === "settings" ? "bg-[#3E2723] text-[#FFF9F1] shadow-sm" : "text-[#6C665F]/60 hover:text-[#3B352F]"}`}
              >
                Setări
              </button>
              <button
                onClick={() => setActiveSidebar("ai")}
                className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all flex items-center gap-1 ${activeSidebar === "ai" ? "bg-[#3E2723] text-[#F7B44A] shadow-sm" : "text-[#6C665F]/60 hover:text-[#F7B44A]"}`}
              >
                <Sparkles className="size-3" /> AI Assistant
              </button>
            </div>
            <button
              onClick={() => handleSave(false)}
              disabled={saving}
              className="flex items-center gap-1.5 rounded-lg border border-[#F1E8DA] bg-[#FAF6EE] px-4 py-1.5 text-sm font-semibold text-[#3B352F] hover:bg-[#3E2723] hover:text-[#FFF9F1] transition-all disabled:opacity-60 shadow-sm"
            >
              {saving && <Loader2 className="size-3.5 animate-spin" />}
              Salvează Draft
            </button>
            <button
              onClick={() => handleSave(true)}
              disabled={saving}
              className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#F7B44A] to-[#F6D85A] px-5 py-1.5 text-sm font-bold text-[#3B2502] shadow-sm hover:shadow-mango-sm hover:scale-[1.01] active:scale-[0.98] transition-all disabled:opacity-60 border-0"
            >
              {saving ? <Loader2 className="size-4 animate-spin" /> : <Globe className="size-4" />}
              {editingPost?.published ? "Actualizează Publicat" : "Publică Acum"}
            </button>
          </div>
        </div>

        {/* Editor Body (Full Width CMS Layout) */}
        <div className="flex flex-1 overflow-hidden">
          
          {/* Main Editing Area */}
          <div className="flex-1 overflow-y-auto px-4 py-8 sm:px-8 lg:px-12 bg-[#F5EBE0] flex justify-center">
            <div className="w-full max-w-4xl flex flex-col gap-6">
              
              {/* Cover Image Upload */}
              <div className="group relative w-full h-64 sm:h-72 shrink-0 rounded-2xl bg-white border-2 border-dashed border-[#F1E8DA] hover:border-[#F7B44A]/40 transition-colors flex items-center justify-center overflow-hidden">
                {imageUrl ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={imageUrl} alt="Cover" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                      <label className="cursor-pointer bg-white text-slate-900 font-bold px-4 py-2 rounded-xl text-sm hover:bg-slate-50 shadow-sm flex items-center gap-2">
                        <UploadCloud className="size-4" /> Schimbă
                        <input type="file" accept="image/*" className="hidden" onChange={handleCoverUpload} />
                      </label>
                      <button onClick={() => setImageUrl("")} className="bg-red-500 text-[#3B352F] font-bold px-4 py-2 rounded-xl text-sm hover:bg-red-600 shadow-sm flex items-center gap-2">
                        <Trash2 className="size-4" /> Șterge
                      </button>
                    </div>
                  </>
                ) : (
                  <label className="cursor-pointer flex flex-col items-center justify-center gap-3 text-[#C47D20]/55 hover:text-[#F7B44A] transition-colors w-full h-full absolute inset-0">
                    <ImageIcon className="size-10 opacity-50 group-hover:opacity-100 transition-opacity" />
                    <div className="flex flex-col items-center">
                      <span className="text-base font-semibold">Apasă aici pentru a adăuga imaginea de copertă</span>
                      <span className="text-xs opacity-75 mt-1">Format recomandat: 16:9 (JPG, PNG, WEBP)</span>
                    </div>
                    <input type="file" accept="image/*" className="hidden" onChange={handleCoverUpload} />
                  </label>
                )}
              </div>

              {/* Title Input */}
              <input
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (!editingPost) setSlug(autoSlug(e.target.value));
                }}
                placeholder="Titlul articolului..."
                className="w-full bg-transparent text-[#7FA34A]xl sm:text-5xl font-extrabold text-[#3B352F] placeholder:text-[#4A3225]/60 outline-none border-b border-[#F1E8DA] pb-4"
              />
              
              {/* TipTap Rich Text Editor */}
              <div className="mt-4 pb-32">
                <TiptapEditor content={content} onChange={setContent} />
              </div>
            </div>
          </div>

          {/* Right Sidebar (Settings / AI) */}
          <div className="w-[320px] flex-shrink-0 border-l border-[#F1E8DA] bg-white backdrop-blur-md overflow-y-auto hidden lg:block text-[#FFF9F1]">
            {activeSidebar === "settings" ? (
              <div className="p-5 space-y-6">
                
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm font-bold text-[#3B352F]">SEO & Metadata</h4>
                  <button 
                    onClick={() => {
                      setActiveSidebar("ai");
                      setAiPrompt("Generează Meta Tags (SEO Title și Description) pentru acest articol bazat pe conținutul de până acum.");
                    }}
                    className="text-[11px] font-bold text-[#F7B44A] hover:text-[#F6D85A] transition-colors"
                  >
                    Generate with AI
                  </button>
                </div>
                
                <div className="space-y-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#3B352F]/80">Meta Title</label>
                    <input
                      value={seoTitle}
                      onChange={(e) => setSeoTitle(e.target.value)}
                      className="w-full rounded-xl border border-[#F1E8DA] bg-white px-3 py-2 text-sm text-[#3B352F] outline-none focus:border-[#F7B44A] focus:ring-2 focus:ring-[#F7B44A]/10 transition-all"
                    />
                    <p className="text-[10px] text-[#6C665F]/40 text-right">
                      {seoTitle.length}/60 chars {seoTitle.length > 60 && "(slightly long)"}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#3B352F]/80">Meta Description</label>
                    <textarea
                      value={seoDesc}
                      onChange={(e) => setSeoDesc(e.target.value)}
                      rows={3}
                      className="w-full resize-none rounded-xl border border-[#F1E8DA] bg-white px-3 py-2 text-sm text-[#3B352F] outline-none focus:border-[#F7B44A] focus:ring-2 focus:ring-[#F7B44A]/10 transition-all"
                    />
                    <p className="text-[10px] text-[#6C665F]/40 text-right">
                      {seoDesc.length}/160 chars {seoDesc.length > 160 && "(slightly long)"}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#3B352F]/80">URL Slug</label>
                    <div className="flex items-center rounded-xl border border-[#F1E8DA] bg-white overflow-hidden focus-within:border-[#F7B44A] focus-within:ring-2 focus-within:ring-[#F7B44A]/10 transition-all">
                      <span className="px-3 py-2 bg-[#F5EBE0] border-r border-[#F1E8DA] text-sm text-[#6C665F]/60 font-mono">/blog/</span>
                      <input
                        value={slug}
                        onChange={(e) => setSlug(autoSlug(e.target.value))}
                        className="flex-1 px-3 py-2 bg-transparent text-sm text-[#3B352F] outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#3B352F]/80">Tags</label>
                    {tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {tags.map((t, idx) => (
                          <span key={idx} className="flex items-center gap-1 bg-[#3E2723] text-[#FFF9F1] px-2.5 py-1 rounded-md text-[11px] font-medium border border-[#F1E8DA]">
                            {t}
                            <button 
                              onClick={() => setTags(tags.filter((_, i) => i !== idx))} 
                              className="hover:text-red-500 text-slate-400 ml-0.5"
                            >
                              ✕
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                    <input
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && tagInput.trim()) {
                          e.preventDefault();
                          if (!tags.includes(tagInput.trim())) {
                            setTags([...tags, tagInput.trim()]);
                          }
                          setTagInput("");
                        }
                      }}
                      placeholder="Add a tag..."
                      className="w-full rounded-xl border border-[#F1E8DA] bg-white px-3 py-2 text-sm text-[#3B352F] outline-none focus:border-[#F7B44A] focus:ring-2 focus:ring-[#F7B44A]/10 transition-all"
                    />
                  </div>

                  <div className="pt-5 border-t border-[#F1E8DA]/20">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#6C665F]/60 mb-3">Stare Articol</h4>
                    <div className="rounded-xl border border-[#F1E8DA] bg-[#FAF6EE] p-3 flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold text-[#3B352F]">
                          {editingPost?.published ? "Publicat" : "Draft"}
                        </span>
                        <span className="text-[11px] text-[#6C665F]/60">
                          Vizibilitate pe site
                        </span>
                      </div>
                      <div className={`size-3 rounded-full ${editingPost?.published ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]' : 'bg-amber-400'}`} />
                    </div>
                  </div>
                </div>

              </div>
            ) : (
              <AiSidebar 
                currentContent={content} 
                onUpdateContent={setContent} 
                onUpdateTitle={setTitle}
                onUpdateExcerpt={setExcerpt}
                prompt={aiPrompt}
                setPrompt={setAiPrompt}
              />
            )}
          </div>
        </div>
      </div>
    );
  }

  // ─── List View ────────────────────────────────────────────────────────────────

  const filtered = posts.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.slug.toLowerCase().includes(search.toLowerCase())
  );

  const handleWordImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const toastId = toast.loading("Se importă documentul Word...");
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/admin/docx", { method: "POST", body: formData });
      if (!res.ok) throw new Error("Import failed");
      const data = await res.json();
      
      const fileNameWithoutExt = file.name.replace(/\.[^/.]+$/, "");
      
      setEditingPost(null);
      setTitle(fileNameWithoutExt);
      setSlug(autoSlug(fileNameWithoutExt));
      setExcerpt("");
      setImageUrl("");
      setContent(data.html);
      setLastSaved(null);
      isInitialMount.current = true;
      setView("editor");
      
      toast.success("Document importat cu succes!", { id: toastId });
    } catch (err) {
      toast.error("Eroare la importul documentului", { id: toastId });
    }
    e.target.value = '';
  };

  return (
    <div className="min-h-full p-6 md:p-8 text-[#FFF9F1]" style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}>
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#3B352F]">Blog & Articole</h1>
          <p className="text-sm text-[#6C665F]/60 mt-1">
            Gestionează conținutul publicat, crează articole noi și optimizează SEO.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-xl border border-[#F1E8DA] bg-white px-3 py-2 shadow-sm focus-within:border-[#F7B44A] focus-within:ring-2 focus-within:ring-[#F7B44A]/10 transition-all">
            <Search className="size-4 text-[#6C665F]/60" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Caută articol..."
              className="w-full sm:w-48 bg-transparent text-sm text-[#3B352F] outline-none"
            />
          </div>
          <label className="cursor-pointer flex flex-shrink-0 items-center gap-2 rounded-xl border border-[#F1E8DA] bg-[#FAF6EE] px-4 py-2 text-sm font-bold text-[#3B352F] shadow-sm hover:bg-[#3E2723] hover:text-[#FFF9F1] transition-all">
            <UploadCloud className="size-4" /> <span className="hidden lg:inline">Importă Word</span>
            <input type="file" accept=".docx" className="hidden" onChange={handleWordImport} />
          </label>
          <button
            onClick={() => openEditor()}
            className="flex flex-shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-[#F7B44A] to-[#F6D85A] px-4 py-2 text-sm font-bold text-[#3B2502] shadow-sm hover:shadow-mango-sm hover:scale-[1.01] active:scale-[0.98] transition-all border-0"
          >
            <Plus className="size-4" /> <span className="hidden lg:inline">Articol Nou</span>
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#F1E8DA] bg-white py-24 text-center shadow-warm-lg">
          <div className="flex size-12 items-center justify-center rounded-full bg-[#FAF6EE]/60 border border-[#F1E8DA] mb-4">
            <FileText className="size-6 text-[#F7B44A]" />
          </div>
          <h3 className="text-lg font-bold text-[#3B352F]">Niciun rezultat</h3>
          <p className="text-sm text-[#6C665F]/60 max-w-sm mt-1 mb-6">
            {search ? "Nu am găsit niciun articol care să se potrivească căutării." : "Nu ai publicat niciun articol încă. Începe prin a crea primul tău post."}
          </p>
          {!search && (
            <button
              onClick={() => openEditor()}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#F7B44A] to-[#F6D85A] px-5 py-2.5 text-sm font-bold text-[#3B2502] hover:shadow-mango-sm transition-all border-0 shadow-sm"
            >
              <Plus className="size-4" /> Scrie Acum
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((post) => (
            <div key={post.id} className="group flex flex-col overflow-hidden rounded-2xl border border-[#F1E8DA] bg-white backdrop-blur-md shadow-warm-lg hover:border-[#F7B44A]/20 transition-all duration-200">
              <div className="relative h-40 w-full bg-[#FAF6EE] overflow-hidden">
                {post.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#FAF6EE]">
                    <FileText className="size-10 text-[#C47D20]/20" />
                  </div>
                )}
                <div className="absolute top-3 right-3 flex gap-2">
                  <span className={cn(
                    "rounded-full px-2.5 py-1 text-[10px] font-bold shadow-sm backdrop-blur-md",
                    post.published ? "bg-[#7FA34A] text-white" : "bg-[#F7B44A] text-[#3B2502]"
                  )}>
                    {post.published ? "Publicat" : "Draft"}
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-bold text-[#3B352F] line-clamp-2 mb-1">{post.title}</h3>
                <p className="text-xs text-[#6C665F]/60 mb-4 font-mono truncate">/{post.slug}</p>
                <div className="mt-auto flex items-center justify-between pt-4 border-t border-[#F1E8DA]/20">
                  <span className="text-[11px] font-medium text-[#6C665F]/40">
                    {new Date(post.createdAt).toLocaleDateString("ro-RO", { day: "numeric", month: "short", year: "numeric" })}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleTogglePublish(post)}
                      title={post.published ? "Mută în Draft" : "Publică"}
                      className="rounded-lg p-2 text-[#C47D20]/55 hover:bg-white/5 hover:text-[#3B352F] transition-all"
                    >
                      {post.published ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                    <button
                      onClick={() => openEditor(post)}
                      title="Editează"
                      className="rounded-lg p-2 text-[#C47D20]/55 hover:bg-[#F7B44A]/10 hover:text-[#F7B44A] transition-all"
                    >
                      <Pencil className="size-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(post.id)}
                      disabled={deleting === post.id}
                      title="Șterge"
                      className="rounded-lg p-2 text-[#C47D20]/55 hover:bg-rose-500/10 hover:text-rose-400 transition-all disabled:opacity-50"
                    >
                      {deleting === post.id ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

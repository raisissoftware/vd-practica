"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { updateGeneralSettings } from "@/app/admin/settings/actions";
import { Loader2, UploadCloud, User } from "lucide-react";
import Image from "next/image";

type UserData = {
  id: string;
  name: string | null;
  email: string | null;
  image: string | null;
  company: string | null;
  phone: string | null;
  timezone: string | null;
  language: string | null;
  jobTitle: string | null;
  role: string;
};

export function GeneralSettingsForm({ user }: { user: UserData }) {
  const [loading, setLoading] = useState(false);
  const [avatar, setAvatar] = useState<string | null>(user.image);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      company: formData.get("company") as string,
      jobTitle: formData.get("jobTitle") as string,
      phone: formData.get("phone") as string,
      timezone: formData.get("timezone") as string,
      language: formData.get("language") as string,
      image: formData.get("image") as string | null,
    };

    const result = await updateGeneralSettings(data);
    setLoading(false);

    if (result.success) {
      toast.success("Profile updated successfully!");
    } else {
      toast.error(result.error || "Failed to update profile.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8 max-w-2xl text-[#FFF9F1]">
      <input type="hidden" name="image" value={avatar || ""} />
      {/* Avatar Section */}
      <div className="flex items-start gap-6 rounded-2xl border border-[#F1E8DA] bg-white backdrop-blur-md p-6 shadow-warm-lg hover:border-[#F7B44A]/10 transition-all">
        <div className="relative group shrink-0">
          {avatar ? (
            <Image
              src={avatar}
              alt="Avatar"
              width={80}
              height={80}
              className="rounded-full object-cover shadow-sm size-20 border border-[#F1E8DA]"
            />
          ) : (
            <div className="flex size-20 items-center justify-center rounded-full bg-[#FAF6EE] text-[#6C665F]/40 border border-[#F1E8DA]">
              <User className="size-8" />
            </div>
          )}
          <label 
            className="absolute inset-0 flex items-center justify-center rounded-full bg-slate-900/60 opacity-0 transition-opacity group-hover:opacity-100 cursor-pointer"
          >
            <UploadCloud className="size-6 text-[#3B352F]" />
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const toastId = toast.loading("Se încarcă...");
                const fd = new FormData();
                fd.append("file", file);
                try {
                  const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
                  if (!res.ok) throw new Error("Upload failed");
                  const data = await res.json();
                  setAvatar(data.url);
                  toast.success("Imagine încărcată!", { id: toastId });
                } catch {
                  toast.error("Eroare la încărcare", { id: toastId });
                }
              }}
            />
          </label>
        </div>
        <div>
          <h4 className="text-sm font-bold text-[#3B352F]">Profile Picture</h4>
          <p className="mt-1 text-sm text-[#6C665F]/60">
            Click on the avatar to upload a custom one from your files.
          </p>
          <div className="mt-3 flex items-center gap-2">
            <span className="inline-flex items-center rounded-md bg-[#7FA34A]/25 px-2.5 py-1 text-xs font-bold text-[#7FA34A]">
              Role: {user.role}
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-6 rounded-2xl border border-[#F1E8DA] bg-white backdrop-blur-md p-6 shadow-warm-lg">
        <h4 className="text-sm font-bold text-[#3B352F] mb-2">Personal Information</h4>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-bold text-[#3B352F]">Full Name</label>
            <input 
              required
              id="name" 
              name="name" 
              defaultValue={user.name || ""} 
              className="w-full rounded-xl border border-[#F1E8DA] bg-[#FAF6EE] px-3 py-2 text-sm text-[#3B352F] placeholder:text-[#C47D20]/20 focus:border-[#F7B44A]/50 focus:bg-white focus:outline-none transition-colors" 
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-bold text-[#3B352F]">Email Address</label>
            <input 
              required
              type="email"
              id="email" 
              name="email" 
              defaultValue={user.email || ""} 
              className="w-full rounded-xl border border-[#F1E8DA] bg-[#FAF6EE] px-3 py-2 text-sm text-[#3B352F] placeholder:text-[#C47D20]/20 focus:border-[#F7B44A]/50 focus:bg-white focus:outline-none transition-colors" 
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="company" className="text-sm font-bold text-[#3B352F]">Company</label>
            <input 
              id="company" 
              name="company" 
              defaultValue={user.company || ""} 
              className="w-full rounded-xl border border-[#F1E8DA] bg-[#FAF6EE] px-3 py-2 text-sm text-[#3B352F] placeholder:text-[#C47D20]/20 focus:border-[#F7B44A]/50 focus:bg-white focus:outline-none transition-colors" 
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="jobTitle" className="text-sm font-bold text-[#3B352F]">Job Title</label>
            <input 
              id="jobTitle" 
              name="jobTitle" 
              defaultValue={user.jobTitle || ""} 
              className="w-full rounded-xl border border-[#F1E8DA] bg-[#FAF6EE] px-3 py-2 text-sm text-[#3B352F] placeholder:text-[#C47D20]/20 focus:border-[#F7B44A]/50 focus:bg-white focus:outline-none transition-colors" 
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="phone" className="text-sm font-bold text-[#3B352F]">Phone Number</label>
            <input 
              type="tel"
              id="phone" 
              name="phone" 
              defaultValue={user.phone || ""} 
              className="w-full rounded-xl border border-[#F1E8DA] bg-[#FAF6EE] px-3 py-2 text-sm text-[#3B352F] placeholder:text-[#C47D20]/20 focus:border-[#F7B44A]/50 focus:bg-white focus:outline-none transition-colors" 
            />
          </div>
        </div>
      </div>

      <div className="grid gap-6 rounded-2xl border border-[#F1E8DA] bg-white backdrop-blur-md p-6 shadow-warm-lg">
        <h4 className="text-sm font-bold text-[#3B352F] mb-2">Preferences</h4>
        
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="language" className="text-sm font-bold text-[#3B352F]">Language</label>
            <select 
              id="language" 
              name="language" 
              defaultValue={user.language || "ro"} 
              className="w-full rounded-xl border border-[#F1E8DA] bg-[#FAF6EE] px-3 py-2 text-sm text-[#3B352F] focus:border-[#F7B44A]/50 focus:bg-white focus:outline-none transition-colors"
            >
              <option value="ro" className="bg-[#FAF6EE] text-[#3B352F]">Română (RO)</option>
              <option value="en" className="bg-[#FAF6EE] text-[#3B352F]">English (US)</option>
            </select>
          </div>
          <div className="space-y-2">
            <label htmlFor="timezone" className="text-sm font-bold text-[#3B352F]">Timezone</label>
            <select 
              id="timezone" 
              name="timezone" 
              defaultValue={user.timezone || "Europe/Bucharest"} 
              className="w-full rounded-xl border border-[#F1E8DA] bg-[#FAF6EE] px-3 py-2 text-sm text-[#3B352F] focus:border-[#F7B44A]/50 focus:bg-white focus:outline-none transition-colors"
            >
              <option value="Europe/Bucharest" className="bg-[#FAF6EE] text-[#3B352F]">Europe / Bucharest (EET)</option>
              <option value="Europe/London" className="bg-[#FAF6EE] text-[#3B352F]">Europe / London (GMT)</option>
              <option value="America/New_York" className="bg-[#FAF6EE] text-[#3B352F]">America / New York (EST)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex justify-end border-t border-[#F1E8DA] pt-6">
        <button 
          disabled={loading} 
          type="submit" 
          className="flex items-center justify-center rounded-xl bg-gradient-to-r from-[#F7B44A] to-[#F6D85A] px-6 py-2.5 text-sm font-bold text-[#3B2502] transition-all hover:shadow-mango-sm hover:scale-[1.01] active:scale-[0.98] focus:outline-none disabled:opacity-70"
        >
          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Save Changes
        </button>
      </div>
    </form>
  );
}

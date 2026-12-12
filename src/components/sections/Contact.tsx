'use client';

import { useState } from "react";
import { Mail, Send, MapPin, Loader2 } from "lucide-react";
import type { Dictionary } from "@/messages/id";

export default function Contact({ copy }: { copy: Dictionary["contact"] }) {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const body = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        setStatus("success");
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section className="bg-[#111115] py-24 px-6 lg:px-20 text-[#f1f0f4] border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* BAGIAN KIRI: Informasi Kontak */}
          <div>
            <h2 className="text-5xl lg:text-7xl font-semibold tracking-[-.06em] mb-8">
              {copy.title}
            </h2>
            <p className="text-[#a5a3ad] text-lg mb-12 max-w-md font-light leading-relaxed">
              {copy.introduction}
            </p>

            <div className="space-y-10">
              {/* Info Email */}
              <div className="flex items-center gap-6 group">
                <div className="p-4 bg-white/[0.04] border border-white/10 rounded-2xl group-hover:bg-[#c7aaf3] group-hover:text-[#0a0a0c] transition-all duration-300">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-[#a5a3ad] mb-1">{copy.emailLabel}</p>
                  <p className="text-lg font-bold">{copy.email}</p>
                </div>
              </div>

              {/* Info Lokasi */}
              <div className="flex items-center gap-6 group">
                <div className="p-4 bg-white/[0.04] border border-white/10 rounded-2xl group-hover:bg-[#c7aaf3] group-hover:text-[#0a0a0c] transition-all duration-300">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-[#a5a3ad] mb-1">{copy.locationLabel}</p>
                  <p className="text-lg font-bold">{copy.location}</p>
                </div>
              </div>
            </div>
          </div>

          {/* BAGIAN KANAN: Formulir Kontak */}
          <div className="bg-[#18181e] border border-white/10 p-8 lg:p-12 rounded-3xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-[#a5a3ad] ml-2">{copy.nameLabel}</label>
                  <input 
                    name="name" 
                    placeholder={copy.namePlaceholder} 
                    required 
                    className="w-full bg-[#0f0f13] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-[#c7aaf3] transition-all text-sm text-[#f1f0f4] placeholder:text-[#85838f]" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-[#a5a3ad] ml-2">{copy.emailFieldLabel}</label>
                  <input 
                    name="email" 
                    type="email" 
                    placeholder={copy.emailPlaceholder} 
                    required 
                    className="w-full bg-[#0f0f13] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-[#c7aaf3] transition-all text-sm text-[#f1f0f4] placeholder:text-[#85838f]" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-[#a5a3ad] ml-2">{copy.subjectLabel}</label>
                <input 
                  name="subject" 
                  placeholder={copy.subjectPlaceholder} 
                  required 
                    className="w-full bg-[#0f0f13] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-[#c7aaf3] transition-all text-sm text-[#f1f0f4] placeholder:text-[#85838f]" 
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-[#a5a3ad] ml-2">{copy.messageLabel}</label>
                <textarea 
                  name="message" 
                  rows={5} 
                  placeholder={copy.messagePlaceholder} 
                  required 
                    className="w-full bg-[#0f0f13] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-[#c7aaf3] transition-all text-sm text-[#f1f0f4] placeholder:text-[#85838f] resize-none"
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-[#e7ec3c] text-[#111115] font-semibold uppercase tracking-[0.16em] py-5 rounded-2xl hover:bg-[#d3d83a] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" size={20} /> : <Send size={18} />}
                {loading ? copy.sending : copy.send}
              </button>

              {/* Notifikasi Status */}
              {status === "success" && (
                <p className="text-green-500 text-center font-bold animate-pulse text-sm">
                  {copy.success}
                </p>
              )}
              {status === "error" && (
                <p className="text-red-500 text-center font-bold text-sm">
                  {copy.error}
                </p>
              )}
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

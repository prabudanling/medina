"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, Loader2, Building2, Users, GraduationCap, Globe, TrendingUp, Megaphone, Landmark } from "lucide-react";
import { SectionHeader } from "./section-header";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { value: "government", label: "Pemerintah", icon: Landmark },
  { value: "investor", label: "Investor", icon: TrendingUp },
  { value: "private", label: "Swasta & Industri", icon: Building2 },
  { value: "academic", label: "Akademisi & Riset", icon: GraduationCap },
  { value: "community", label: "Komunitas & Masyarakat", icon: Users },
  { value: "international", label: "Mitra Internasional", icon: Globe },
  { value: "media", label: "Media & Teknologi", icon: Megaphone },
];

export function Partnership() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    organization: "",
    role: "",
    category: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.email || !form.category || !form.message) {
      setErrorMsg("Mohon lengkapi nama, email, kategori, dan pesan.");
      setStatus("error");
      return;
    }
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/partnership", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Terjadi kesalahan");
      setStatus("success");
      setForm({ fullName: "", email: "", phone: "", organization: "", role: "", category: "", message: "" });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Terjadi kesalahan");
      setStatus("error");
    }
  };

  return (
    <section id="partnership" className="relative scroll-mt-nav py-24 md:py-32 bg-medina-light overflow-hidden">
      <div className="absolute inset-0 bg-grid-gold opacity-40" />
      <div className="absolute top-1/4 left-0 h-96 w-96 rounded-full bg-gold/10 blur-[120px]" />
      <div className="absolute bottom-1/4 right-0 h-96 w-96 rounded-full bg-navy/6 blur-[120px]" />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Bergabung dengan Ekosistem"
          title="Jadilah Bagian dari"
          highlight="Sejarah Digital Indonesia"
          description="Ini bukan sekadar proyek teknologi. Ini adalah gerakan kemerdekaan digital kedua bagi Indonesia. Bergabunglah dengan MEDINA CAPITAL — dukung INA GOV, investasikan dalam infrastruktur digital berdaulat."
        />

        <div className="mt-14 grid lg:grid-cols-5 gap-8 items-start">
          {/* Left: Value proposition — Navy accent cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="rounded-2xl bg-navy-accent p-6 gold-border-glow-strong overflow-hidden relative">
              <div className="absolute inset-0 bg-grid-gold opacity-15" />
              <div className="relative">
                <h3 className="font-display font-bold text-white text-lg mb-4">Call to Action</h3>
                <div className="space-y-3 text-sm text-white/80">
                  <p>
                    <span className="font-semibold text-gold">Pemerintah:</span> Dukung regulasi pro-digital
                    dan integrasi SPBE nasional.
                  </p>
                  <p>
                    <span className="font-semibold text-gold">Investor:</span> Ekosistem digital terbesar
                    ASEAN dengan return jangka panjang.
                  </p>
                  <p>
                    <span className="font-semibold text-gold">Akademisi:</span> Riset dan inovasi untuk
                    sovereign AI dan teknologi berdaulat.
                  </p>
                  <p>
                    <span className="font-semibold text-gold">Rakyat:</span> Adopsi dan partisipasi dalam
                    INA GOV Super App.
                  </p>
                  <p>
                    <span className="font-semibold text-gold">Dunia:</span> Kemitraan setara untuk
                    transformasi digital regional.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-navy/10 bg-white p-6 shadow-sm">
              <div className="font-display text-3xl font-bold text-navy">46</div>
              <div className="text-sm text-text-secondary mt-1 font-medium">Dewan Pakar lintas bidang</div>
              <div className="text-xs text-text-muted">150+ tahun pengalaman gabungan</div>
              <div className="mt-4 pt-4 border-t border-navy/10 grid grid-cols-2 gap-3">
                <div>
                  <div className="font-display text-xl font-bold text-gold-dark">20</div>
                  <div className="text-[10px] text-text-muted font-medium">Domain strategis</div>
                </div>
                <div>
                  <div className="font-display text-xl font-bold text-gold-dark">165</div>
                  <div className="text-[10px] text-text-muted font-medium">Dokumen PGA</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="rounded-2xl bg-white p-6 sm:p-8 shadow-2xl shadow-navy/10 border border-navy/10">
              {status === "success" ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", duration: 0.6 }}
                    className="h-20 w-20 rounded-full bg-emerald-50 flex items-center justify-center mb-4"
                  >
                    <CheckCircle2 className="h-12 w-12 text-emerald-600" />
                  </motion.div>
                  <h3 className="font-display font-bold text-navy text-xl">Pendaftaran Diterima!</h3>
                  <p className="text-sm text-text-secondary mt-2 max-w-sm">
                    Terima kasih telah bergabung dengan ekosistem MEDINA CAPITAL. Tim kami akan
                    menghubungi Anda dalam 2–3 hari kerja.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-6 text-sm font-bold text-gold-dark hover:underline"
                  >
                    Kirim pendaftaran lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field
                      label="Nama Lengkap *"
                      value={form.fullName}
                      onChange={(v) => setForm({ ...form, fullName: v })}
                      placeholder="Nama Anda"
                    />
                    <Field
                      label="Email *"
                      type="email"
                      value={form.email}
                      onChange={(v) => setForm({ ...form, email: v })}
                      placeholder="email@organisasi.go.id"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field
                      label="Telepon"
                      value={form.phone}
                      onChange={(v) => setForm({ ...form, phone: v })}
                      placeholder="+62 8xx-xxxx-xxxx"
                    />
                    <Field
                      label="Organisasi"
                      value={form.organization}
                      onChange={(v) => setForm({ ...form, organization: v })}
                      placeholder="Instansi / Perusahaan / Universitas"
                    />
                  </div>
                  <Field
                    label="Jabatan / Peran"
                    value={form.role}
                    onChange={(v) => setForm({ ...form, role: v })}
                    placeholder="Contoh: Direktur, Peneliti, CEO"
                  />

                  {/* Category selector */}
                  <div>
                    <label className="block text-xs font-bold text-navy mb-2">
                      Kategori Stakeholder *
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {CATEGORIES.map((cat) => {
                        const Icon = cat.icon;
                        const active = form.category === cat.value;
                        return (
                          <button
                            key={cat.value}
                            type="button"
                            onClick={() => setForm({ ...form, category: cat.value })}
                            className={cn(
                              "flex flex-col items-center gap-1.5 rounded-xl border p-3 text-center transition-all",
                              active
                                ? "border-gold bg-gold/10 text-navy shadow-md"
                                : "border-navy/10 bg-surface-alt text-text-secondary hover:border-gold/30"
                            )}
                          >
                            <Icon className="h-5 w-5" />
                            <span className="text-[10px] font-semibold leading-tight">{cat.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-navy mb-2">
                      Pesan / Minat Kolaborasi *
                    </label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Ceritakan bagaimana Anda ingin berkontribusi pada ekosistem MEDINA CAPITAL..."
                      rows={4}
                      className="w-full rounded-xl border border-navy/15 bg-surface-alt px-4 py-3 text-sm text-navy placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold/40 resize-none"
                    />
                  </div>

                  {status === "error" && (
                    <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="shine-on-hover group w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy to-navy-deep px-6 py-3.5 text-base font-semibold text-gold shadow-xl shadow-navy/20 hover:shadow-navy/40 transition-all hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Mengirim...
                      </>
                    ) : (
                      <>
                        Kirim Pendaftaran
                        <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>
                  <p className="text-center text-[11px] text-text-muted">
                    Dengan mendaftar, Anda menyetujui untuk dihubungi oleh tim MEDINA CAPITAL.
                    Data Anda dilindungi sesuai UU PDP.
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

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-bold text-navy mb-2">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-navy/15 bg-surface-alt px-4 py-2.5 text-sm text-navy placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold/40"
      />
    </div>
  );
}

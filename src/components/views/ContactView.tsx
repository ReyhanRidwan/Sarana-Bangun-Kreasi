/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MapPin, Phone, Clock, Send, CheckCircle, ArrowRight, Map } from 'lucide-react';

export default function ContactView() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    projectType: 'bangun-baru',
    address: '',
    message: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activePlaceholderPin, setActivePlaceholderPin] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    
    // Smooth simulation of form transmission
    setIsSubmitted(true);
  };

  // Pre-configured link for manual whatsapp custom message forwarding
  const whatsappForwardUrl = `https://wa.me/6281315150670?text=Halo%20Sarana%20Bangun%20Kreasi,%20saya%20${encodeURIComponent(formData.name)}.%20Ingin%20mengajukan%20proyek%20${encodeURIComponent(formData.projectType)}%20di%20${encodeURIComponent(formData.address)}.%20Berikut%20pesan:%20${encodeURIComponent(formData.message)}`;

  return (
    <div id="contact-page-view" className="bg-zinc-950 text-white min-h-screen">
      
      {/* 1. SECTION BANNER */}
      <section className="relative py-20 bg-zinc-90 w-full overflow-hidden border-b border-zinc-850">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <span className="inline-block rounded-full bg-orange-600/10 px-3 py-1 text-xs font-bold tracking-widest text-orange-500 uppercase border border-orange-500/20">
            DOKUMEN SURVEI LAHAN
          </span>
          <h1 className="mt-4 text-3xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight">
            KONSULTASI DAN HUBUNGI KAMI
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-xs md:text-sm text-zinc-400 font-sans leading-relaxed uppercase">
            Survei lokasi wilayah Tangerang Jabodetabek gratis. Isi dokumen survei di bawah untuk dijadwalkan dengan insinyur sipil kami.
          </p>
        </div>
      </section>

      {/* 2. DUA KOLOM: KIRI INFO KONTAK ELEGANT ZINC-900 COLOURED, KANAN INPUT BERSIH */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* KOLOM KIRI (INFO KONTAK ZINC-900) */}
          <div className="lg:col-span-5 rounded-2xl border border-zinc-800 bg-zinc-900 p-8 shadow-2xl relative overflow-hidden">
            {/* Background design elements */}
            <div className="absolute top-0 right-0 h-24 w-24 bg-orange-600/5 rounded-full blur-2xl pointer-events-none" />
            
            <h2 className="text-xl font-bold tracking-wider text-white uppercase mb-2">
              KANTOR WORKSHOP UTAMA
            </h2>
            <p className="text-[10px] text-zinc-500 font-bold tracking-widest uppercase mb-8">
              SARANA BANGUN KREASI
            </p>

            <div className="space-y-8">
              {/* Alamat */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-600/15 text-orange-500 border border-orange-500/20">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-zinc-300 uppercase tracking-wide">Alamat Fisik Workshop</p>
                  <p className="mt-1.5 text-xs text-zinc-400 font-sans leading-relaxed">
                    Pondok Bahar Raya No.16 blok F, RT.001/RW.007, Pd. Bahar, Kec. Karang Tengah, Kota Tangerang, Banten 15159
                  </p>
                </div>
              </div>

              {/* Whatsapp */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-600/15 text-orange-500 border border-orange-500/20">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-zinc-300 uppercase tracking-wide">Hubungi WhatsApp Resmi</p>
                  <a 
                    href="https://wa.me/6281315150670" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-block text-sm font-black text-orange-500 hover:text-orange-400 font-mono transition-colors"
                  >
                    +62 813-1515-0670
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-600/15 text-orange-500 border border-orange-500/20">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-zinc-300 uppercase tracking-wide">Email Resmi Perusahaan</p>
                  <a 
                    href="mailto:contact@saranabangunkreasi.com"
                    className="mt-1.5 inline-block text-xs font-mono font-semibold text-zinc-300 hover:text-white transition-colors"
                  >
                    contact@saranabangunkreasi.com
                  </a>
                </div>
              </div>

              {/* Jam Operasional */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-600/15 text-orange-500 border border-orange-500/20">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-zinc-300 uppercase tracking-wide">Jam Konsultasi & Operasional</p>
                  <p className="mt-1.5 text-xs text-zinc-400 font-sans leading-relaxed">
                    Senin – Sabtu: 08:30 WIB – 17:00 WIB
                  </p>
                  <p className="text-[10px] text-zinc-500 font-sans italic">
                    * Minggu / Libur Nasional: hanya menerima konsultasi chat darurat.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-zinc-805/80 text-center">
              <span className="text-[9px] text-zinc-500 tracking-widest font-mono uppercase">
                TGL. PEMBARUAN SISTEM: JUNI 2026
              </span>
            </div>
          </div>

          {/* KOLOM KANAN (FORM HUBUNGI) */}
          <div className="lg:col-span-7 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-8 shadow-xl">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="form"
                  onSubmit={handleSubmit} 
                  className="space-y-5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Nama Lengkap */}
                    <div className="space-y-1.5">
                      <label htmlFor="name-input" className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                        Nama Lengkap Anda *
                      </label>
                      <input
                        id="name-input"
                        type="text"
                        required
                        placeholder="Contoh: Bapak Anton"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-orange-500 transition-colors"
                      />
                    </div>

                    {/* No WhatsApp */}
                    <div className="space-y-1.5">
                      <label htmlFor="phone-input" className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                        Nomor Phone / WhatsApp *
                      </label>
                      <input
                        id="phone-input"
                        type="tel"
                        required
                        placeholder="Contoh: 08123456789"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-4 py-3 text-xs font-mono text-white placeholder-zinc-600 focus:outline-none focus:border-orange-500 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Kategori Jasa Proyek */}
                  <div className="space-y-1.5">
                    <label htmlFor="project-type-input" className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                      Kategori Kebutuhan Konstruksi
                    </label>
                    <select
                      id="project-type-input"
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-4 py-3 text-xs text-zinc-300 focus:outline-none focus:border-orange-500 transition-colors cursor-pointer"
                    >
                      <option value="bangun-baru">Pembangunan Rumah Baru Dari Nol</option>
                      <option value="renovasi-total">Renovasi Rumah Total</option>
                      <option value="renovasi-parsial">Renovasi Parsial / Interior Ruang</option>
                      <option value="desain-arsitektur">Hanya Pembuatan Desain Arsitektur & RAB</option>
                    </select>
                  </div>

                  {/* Alamat Lahan */}
                  <div className="space-y-1.5">
                    <label htmlFor="address-input" className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                      Rencana Lokasi Lahan / Alamat Proyek
                    </label>
                    <input
                      id="address-input"
                      type="text"
                      placeholder="Contoh: Perumahan Bintaro Ring 3, Karang Tengah"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-orange-500 transition-colors"
                    />
                  </div>

                  {/* Rincian Pesan */}
                  <div className="space-y-1.5">
                    <label htmlFor="message-input" className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                      Rincian Pekerjaan & Pertanyaan Khusus
                    </label>
                    <textarea
                      id="message-input"
                      rows={4}
                      placeholder="Contoh: Ingin bangun rumah 2 lantai luas tanah 120m2 dengan material premium batu hebel. Minta dikirim brosur penawaran harga."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-orange-500 transition-colors font-sans resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      id="btn-submit-survei"
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-orange-600 py-3.5 text-xs font-bold tracking-widest text-white uppercase transition-all hover:bg-orange-700 shadow-lg shadow-orange-600/10 focus:outline-none"
                    >
                      Kirim Dokumen Konsultasi
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  className="p-8 text-center bg-zinc-950 border border-orange-500/15 rounded-xl space-y-6"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <CheckCircle className="h-12 w-12 text-orange-500 mx-auto animate-pulse" />
                  
                  <div>
                    <h3 className="text-lg font-black uppercase text-white tracking-tight">KONSULTASI DIKIRIM</h3>
                    <p className="text-xs text-zinc-400 mt-2 leading-relaxed font-sans">
                      Terima kasih, Bapak/Ibu <strong className="text-white">{formData.name}</strong>. Tim administrasi teknik Sarana Bangun Kreasi telah merekam rincian rencana proyek Anda. Untuk tanggapan instan kurang dari 15 menit, silakan teruskan ke chat WhatsApp resmi di bawah ini.
                    </p>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href={whatsappForwardUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 py-3.5 text-xs font-bold tracking-widest text-white uppercase shadow-lg shadow-orange-600/15"
                    >
                      Teruskan Langsung ke WA
                      <ArrowRight className="h-4 w-4" />
                    </a>
                    
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({ name: '', phone: '', projectType: 'bangun-baru', address: '', message: '' });
                      }}
                      className="rounded-xl border border-zinc-800 bg-zinc-900 px-6 py-3.5 text-xs font-bold text-zinc-300 uppercase hover:text-white"
                    >
                      Isi Form Baru
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 3. DIAGRAM SKETCH MAP PLACEHOLDER (Blueprint grid + Bouncy pin) */}
      <section className="py-20 border-t border-zinc-900 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10">
            <span className="text-[10px] font-bold tracking-widest text-orange-500 uppercase">
              REPRESENTASI MAP BLUEPRINT
            </span>
            <h2 className="mt-2 text-2xl font-extrabold uppercase tracking-tight text-white md:text-3xl">
              PETA WORKSHOP & KOORDINAT
            </h2>
            <div className="mx-auto mt-3 h-1 w-20 bg-orange-600 rounded" />
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900 p-4 md:p-8 h-[380px] flex items-center justify-center">
            {/* Visual Blueprint Vector Matrix Style Placeholder */}
            <div className="absolute inset-0 bg-zinc-950 bg-[radial-gradient(#1e1e24_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
            
            {/* Isometric abstract streets lines in dark zinc */}
            <svg className="absolute inset-0 h-full w-full opacity-10 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              <path d="M 0 100 L 800 100 M 0 250 L 1200 250 M 200 0 L 200 600 M 600 0 L 600 600" stroke="#f97316" strokeWidth="2" />
              <path d="M 120 50 L 500 500" stroke="#52525b" strokeWidth="1" strokeDasharray="5,5" />
              <circle cx="200" cy="250" r="100" fill="none" stroke="#f97316" strokeWidth="1" strokeDasharray="3,3" />
            </svg>

            <div className="relative z-10 flex flex-col items-center text-center max-w-sm">
              {/* Interactive bounciness Pin */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                onClick={() => setActivePlaceholderPin(!activePlaceholderPin)}
                className="flex h-16 w-16 cursor-pointer items-center justify-center rounded-full bg-orange-600 text-white shadow-2xl shadow-orange-600/30 border-4 border-zinc-900"
                title="Tekan Pin untuk detail lokasi"
              >
                <MapPin className="h-8 w-8 stroke-[2.5]" />
              </motion.div>
              
              <AnimatePresence>
                {activePlaceholderPin ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 10 }}
                    className="mt-6 rounded-xl bg-zinc-950 p-4 border border-orange-500/30 shadow-2xl"
                  >
                    <p className="text-[11px] font-bold text-orange-500 tracking-wider">KANTOR SARANA BANGUN KREASI</p>
                    <p className="mt-1 text-[10px] text-zinc-300 font-sans leading-relaxed">
                      Pondok Bahar Raya No.16, Pd. Bahar, Karang Tengah, Tangerang.
                    </p>
                    <p className="text-[9px] text-zinc-500 font-mono mt-2">Lat: -6.197940, Lon: 106.708940</p>
                  </motion.div>
                ) : (
                  <p className="mt-4 text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                    Klik Pin untuk Membuka Koordinat Teknis
                  </p>
                )}
              </AnimatePresence>

              <div className="mt-8">
                <p className="text-[11px] text-zinc-500">
                  Untuk melihat peta satelit atau jalanan Google Maps secara live, silakan gulir halaman ke bawah.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

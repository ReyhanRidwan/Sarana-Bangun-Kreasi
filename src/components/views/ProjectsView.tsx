/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Sparkles, CheckCircle, Hammer, ArrowRight, ShieldCheck, MapPin } from 'lucide-react';
import { PROJECTS_DATA } from '../../data';
import BeforeAfterSlider from '../BeforeAfterSlider';
import ProjectCarousel from '../ProjectCarousel';

export default function ProjectsView() {
  return (
    <div id="projects-page-view" className="bg-zinc-950 text-white min-h-screen">
      
      {/* 1. HEADER DENGAN BACKGROUND FULL ORANGE DAN EFEK BLUR DEKORATIF */}
      <section className="relative py-20 overflow-hidden bg-orange-600">
        {/* Blur Decorative overlays */}
        <div className="absolute -top-12 -left-12 h-64 w-64 rounded-full bg-orange-500 blur-3xl opacity-50" />
        <div className="absolute -bottom-12 -right-12 h-64 w-64 rounded-full bg-amber-400 blur-3xl opacity-50 select-none pointer-events-none" />
        
        {/* Dot pattern background */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-md px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-white mb-4"
          >
            <Sparkles className="h-3.5 w-3.5 text-white" />
            PORTOFOLIO TERINTEGRASI
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase"
          >
            PROYEK PILIHAN KAMI
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-4 max-w-2xl text-xs md:text-sm font-semibold tracking-wide text-orange-100 uppercase"
          >
            Dari bangun baru mewah hingga renovasi total presisi, lihat bagaimana kami mewujudkan struktur hunian berkelas.
          </motion.p>
        </div>
      </section>

      {/* 2. DAFTAR PROYEK UTAMA (3 Proyek) */}
      <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto space-y-32">
        {PROJECTS_DATA.map((project, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={project.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-start ${
                isEven ? '' : 'lg:flex-row-reverse'
              }`}
            >
              {/* KOLOM KIRI (DESKTOP): INFO PROYEK */}
              <div className={`space-y-6 lg:col-span-5 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                {/* Visual structural metadata */}
                <div className="flex items-center gap-2.5">
                  <span className="rounded bg-orange-600/10 px-2 py-1 text-[10px] font-bold text-orange-500 uppercase border border-orange-500/20">
                    Proyek {index + 1} of 3
                  </span>
                  <span className="text-zinc-500 text-xs flex items-center gap-1.5 font-bold uppercase">
                    <MapPin className="h-3.5 w-3.5 text-orange-500" />
                    Tangerang
                  </span>
                </div>

                <h2 className="text-xl md:text-2xl uppercase tracking-wider text-white font-extrabold leading-tight">
                  {project.title}
                </h2>
                <h3 className="text-xs uppercase font-bold tracking-widest text-zinc-400">
                  {project.subTitle}
                </h3>
                <div className="h-1 w-16 bg-orange-600 rounded" />

                {/* Challenges & Solutions: miring (italic) and beautifully labeled */}
                <div className="space-y-5 pt-2">
                  <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
                    <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase flex items-center gap-1.5 mb-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-zinc-500" />
                      TANTANGAN PROYEK:
                    </span>
                    <p className="text-xs text-zinc-400 leading-relaxed italic font-sans pl-3 border-l-2 border-zinc-700">
                      "{project.challenge}"
                    </p>
                  </div>

                  <div className="rounded-xl border border-orange-600/10 bg-orange-950/5 p-5">
                    <span className="text-[10px] font-bold tracking-widest text-orange-500 uppercase flex items-center gap-1.5 mb-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                      SOLUSI & PENGERJAAN:
                    </span>
                    <p className="text-xs text-zinc-300 leading-relaxed italic font-sans pl-3 border-l-2 border-orange-500">
                      "{project.solution}"
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-zinc-900 px-2.5 py-1 text-[10px] font-semibold text-zinc-400 uppercase border border-zinc-850">
                    <CheckCircle className="h-3 w-3 text-orange-500" /> Pondasi Mini Pile
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-zinc-900 px-2.5 py-1 text-[10px] font-semibold text-zinc-400 uppercase border border-zinc-850">
                    <CheckCircle className="h-3 w-3 text-orange-500" /> Beton Bertulang
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-zinc-900 px-2.5 py-1 text-[10px] font-semibold text-zinc-400 uppercase border border-zinc-850">
                    <CheckCircle className="h-3 w-3 text-orange-500" /> Finishing Marmer
                  </span>
                </div>
              </div>

              {/* KOLOM KANAN (DESKTOP): VISUAL PROYEK (BEFORE-AFTER & GALLERY CAROUSEL) */}
              <div className={`space-y-6 lg:col-span-7 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                {/* 1. Before After Comparing component */}
                <div className="space-y-2">
                  <span className="text-[9px] font-bold tracking-widest text-zinc-500 uppercase block pl-1">
                    INTERAKTIF SLIDER PERBANDINGAN:
                  </span>
                  <BeforeAfterSlider
                    beforeSrc={project.beforeUrl}
                    afterSrc={project.afterUrl}
                    beforeAlt={`Sebelum ${project.title}`}
                    afterAlt={`Setelah ${project.title}`}
                    aspectRatio="aspect-video"
                  />
                </div>

                {/* 2. Auto-slide gallery (3 images) */}
                <div className="space-y-2 pt-2">
                  <span className="text-[9px] font-bold tracking-widest text-zinc-500 uppercase block pl-1">
                    DETAIL KONSTRUKSI LAPANGAN:
                  </span>
                  <ProjectCarousel
                    images={project.gallery}
                    projectTitle={project.title}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* 3. CALL-TO-ACTION (CTA) DI PALING BAWAH HALAMAN */}
      <section id="projects-cta" className="py-20 border-t border-zinc-900 bg-zinc-950 text-center relative px-4">
        <div className="absolute inset-0 bg-gradient-to-t from-orange-950/10 to-transparent pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          <Hammer className="h-10 w-10 text-orange-500 mx-auto animate-bounce" />
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
            TERTARIK MEMILIKI HASIL SEPERTI INI?
          </h2>
          <p className="text-xs md:text-sm text-zinc-400 font-sans leading-relaxed max-w-xl mx-auto">
            Hubungi penanggung jawab ahli konstruksi sipil kami lewat WhatsApp sekarang. Kami siap menjadwalkan kunjungan tim teknis ke lahan Anda gratis!
          </p>

          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
            <a
              id="projects-cta-wa"
              href="https://wa.me/6281315150670?text=Halo%20Sarana%20Bangun%20Kreasi,%20saya%20sudah%20melihat%20portofolio%20proyek%20pilihan%20Anda.%20Ingin%20survei%20lokasi/lahan."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-8 py-3.5 text-xs font-bold tracking-widest text-white uppercase hover:bg-orange-700 shadow-xl shadow-orange-600/10 transition-all"
            >
              KONSULTASI GRATIS VIA WHATSAPP
            </a>
            <a
              href="https://wa.me/6281315150670?text=Halo%20Sarana%20Bangun%20Kreasi,%20saya%20tertarik%20minta%20penawaran%20harga%20RAB%20detail."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-800/40 px-8 py-3.5 text-xs font-bold tracking-widest text-zinc-300 uppercase hover:bg-zinc-800 hover:text-white transition-all"
            >
              MINTA PENAWARAN HARGA
              <ArrowRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}

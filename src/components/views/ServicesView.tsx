/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  Home as HomeIcon, 
  Wrench, 
  PenTool, 
  Compass, 
  CheckCircle, 
  Check, 
  PhoneCall, 
  ShieldCheck, 
  Sparkles,
  Zap
} from 'lucide-react';
import { SERVICES_DATA } from '../../data';
import OptimizedImage from '../OptimizedImage';

export default function ServicesView() {
  // Map core icons
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Home': return <HomeIcon className="h-6 w-6 text-white" />;
      case 'Wrench': return <Wrench className="h-6 w-6 text-white" />;
      case 'PenTool': return <PenTool className="h-6 w-6 text-white" />;
      case 'Compass': return <Compass className="h-6 w-6 text-white" />;
      default: return <HomeIcon className="h-6 w-6 text-white" />;
    }
  };

  return (
    <div id="services-page-view" className="bg-zinc-950 text-white min-h-screen">
      
      {/* 1. SECTION HEADER */}
      <section className="relative py-20 bg-zinc-900 border-b border-zinc-850 overflow-hidden">
        {/* Decorative Grid Mesh */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(249,115,22,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(249,115,22,0.03)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center">
          <motion.span
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block rounded-full bg-orange-600/10 px-3 py-1 text-xs font-bold tracking-widest text-orange-500 uppercase border border-orange-500/20"
          >
            MENU JASA KONSTRUKSI
          </motion.span>
          
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-3xl md:text-5xl font-black uppercase tracking-tight text-white"
          >
            LAYANAN UTAMA KAMI
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-4 max-w-2xl text-xs md:text-sm text-zinc-400 font-sans leading-relaxed uppercase"
          >
            Dukungan insinyur sipil dan pengrajin tukang profesional Tangerang berpengalaman dalam menjamin kekuatan struktural jangka panjang.
          </motion.p>
        </div>
      </section>

      {/* 2. DUA KOLOM GRID LAYOUT DENGAN SHADOW BESAR SAAT KARTU DI-HOVER */}
      <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {SERVICES_DATA.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 transition-all duration-300 hover:border-orange-500/30 hover:shadow-[0_20px_50px_rgba(0,0,0,0.6)] group"
            >
              {/* Supporting Image wrapper with CLS prevention aspect ratio */}
              <div className="relative">
                <OptimizedImage
                  src={service.imageUrl}
                  alt={service.title}
                  aspectRatio="aspect-[16/10]"
                />
                
                {/* Embedded floating badge containing dyn mapped Lucide icon with orange background */}
                <div className="absolute -bottom-6 left-6 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-600 border-2 border-zinc-900 shadow-xl shadow-orange-600/20 group-hover:bg-orange-500 transition-colors">
                  {getIcon(service.iconName)}
                </div>
              </div>

              {/* Card textual content body */}
              <div className="p-8 pt-10 flex-grow flex flex-col justify-between">
                <div>
                  <h2 className="text-lg font-extrabold tracking-wide text-white uppercase group-hover:text-orange-500 transition-colors duration-200">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-xs md:text-sm leading-relaxed text-zinc-400 font-sans">
                    {service.description}
                  </p>

                  <div className="mt-6 border-t border-zinc-800/60 pt-6">
                    <p className="text-[10px] font-bold tracking-widest text-zinc-300 uppercase mb-4">
                      RINCIAN ELEMEN PEKERJAAN:
                    </p>
                    <ul className="space-y-2 text-xs text-zinc-400">
                      {service.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5 font-sans leading-relaxed">
                          <Check className="h-4.5 w-4.5 text-orange-500 shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Sub control CTA per service */}
                <div className="mt-8 pt-5 border-t border-zinc-500/10 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[10px] text-zinc-500 font-bold uppercase">
                    <ShieldCheck className="h-4 w-4 text-orange-500" />
                    Garansi Mutu Perusahaan
                  </div>
                  
                  <a
                    href={`https://wa.me/6281315150670?text=Halo%20Sarana%20Bangun%20Kreasi,%20saya%20tertarik%20tanya%20detail%20mengenai%20jasa%20${service.title}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg bg-zinc-950 border border-zinc-800 px-4 py-2 text-[10px] font-bold tracking-widest text-zinc-300 uppercase transition-all hover:bg-zinc-800 hover:text-orange-500 hover:border-orange-500/40"
                  >
                    Tanya via WA
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. TRUST FACTOR INFO SECTION */}
      <section className="py-20 border-t border-zinc-900 bg-zinc-900/10 px-4">
        <div className="max-w-5xl mx-auto rounded-3xl border border-zinc-800 bg-zinc-900 p-8 md:p-12 text-center flex flex-col items-center">
          <Sparkles className="h-10 w-10 text-orange-500 mb-6" />
          <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-white">
            MENGAPA MEMILIH SARANA BANGUN KREASI?
          </h2>
          <p className="mt-3 text-xs md:text-sm text-zinc-400 max-w-2xl font-sans leading-relaxed mx-auto">
            Kami menggabungkan profesionalisme gambar arsitektur modern dengan kekuatan struktur teknis teknik sipil terkendali. Pelaporan berkala dikirim bertahap menggaransi setiap meter persegi terisi dengan mutu tinggi.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full mt-10">
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-850">
              <Zap className="h-6 w-6 text-orange-500 mx-auto" />
              <p className="text-xs font-bold text-white uppercase tracking-wider mt-3">Selesai Tepat Waktu</p>
              <p className="text-[11px] leading-relaxed text-zinc-500 font-sans mt-2">Denda penalti keterlambatan tercantum jelas di dokumen Kontrak SPK.</p>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-850">
              <ShieldCheck className="h-6 w-6 text-orange-500 mx-auto" />
              <p className="text-xs font-bold text-white uppercase tracking-wider mt-3">Garansi Struktur Nyata</p>
              <p className="text-[11px] leading-relaxed text-zinc-500 font-sans mt-2">Garansi kebocoran atap dan keretakan struktural minimal hingga 3 bulan paska serah terima.</p>
            </div>
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-850">
              <CheckCircle className="h-6 w-6 text-orange-500 mx-auto" />
              <p className="text-xs font-bold text-white uppercase tracking-wider mt-3">Transparan Tanpa Selisih</p>
              <p className="text-[11px] leading-relaxed text-zinc-500 font-sans mt-2">Biaya material dan upah tukang terkunci. Tidak ada biaya siluman tidak terduga.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CTA FOOTER SECTION */}
      <section className="py-20 border-t border-zinc-900 bg-zinc-950 text-center px-4">
        <div className="max-w-3xl mx-auto space-y-6">
          <PhoneCall className="h-10 w-10 text-orange-500 mx-auto" />
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
            KONSULTASIKAN LUAS RUMAH ANDA
          </h2>
          <p className="text-xs md:text-sm text-zinc-400 font-sans leading-relaxed max-w-xl mx-auto">
            Ingin bangun baru atau renovasi di area Tangerang dan Jabodetabek? Tim survei sipil kami siap meluncur ke alamat Anda untuk mengukur lahan secara akurat.
          </p>

          <a
            href="https://wa.me/6281315150670?text=Halo%20Sarana%20Bangun%20Kreasi,%20saya%20tertarik%20minta%20jadwal%20survei%20dan%20konsultasi%20desain."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-8 py-4 text-xs font-bold tracking-widest text-white uppercase hover:bg-orange-700 shadow-xl shadow-orange-600/10 transition-all"
          >
            KLIK WHATSAPP UNTUK KONSULTASI
          </a>
        </div>
      </section>

    </div>
  );
}

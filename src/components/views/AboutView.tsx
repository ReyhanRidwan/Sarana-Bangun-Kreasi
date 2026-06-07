/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Target, Compass, Sparkles, Quote, Shield, CheckCircle } from 'lucide-react';
import { IMAGES } from '../../constants/images';
import OptimizedImage from '../OptimizedImage';

export default function AboutView() {
  
  // Stagger wrapper for animate entrance
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25
      }
    }
  };

  const itemAnimate = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <div id="about-page-view" className="bg-zinc-950 text-white min-h-screen">
      
      {/* 1. SECTION BANNER */}
      <section className="relative py-20 bg-zinc-90 w-full overflow-hidden border-b border-zinc-850">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <span className="inline-block rounded-full bg-orange-600/10 px-3 py-1 text-xs font-bold tracking-widest text-orange-500 uppercase border border-orange-500/20">
            Mengenal Perusahaan
          </span>
          <h1 className="mt-4 text-3xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight">
            TENTANG SARANA BANGUN KREASI
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-xs md:text-sm text-zinc-400 font-sans leading-relaxed uppercase">
            Membangun rasa aman melalui integritas kalkulasi teknik sipil dan ketelitian karya kustom para pengrajin konstruksi di area Tangerang.
          </p>
        </div>
      </section>

      {/* 2. TEAM OVERVIEW */}
      <section className="py-16 max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <OptimizedImage
              src={IMAGES.about.team}
              alt="Tim Pembangunan Sarana Bangun Kreasi"
              aspectRatio="aspect-video"
              wrapperClassName="rounded-2xl border border-zinc-800 shadow-2xl"
            />
          </div>
          
          <div className="lg:col-span-5 space-y-6">
            <div className="h-1 w-12 bg-orange-600 rounded" />
            <span className="text-[10px] font-bold tracking-widest text-orange-500 uppercase block">
              DEDIKASI PENUH DI LAPANGAN
            </span>
            <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-white leading-tight">
              KREASI KOKOH PENGERJAAN PRESISI
            </h2>
            <p className="text-xs md:text-sm text-zinc-400 font-sans leading-relaxed">
              Berawal dari komitmen menghadirkan layanan kontraktor yang transparan, bebas dari selisih anggaran RAB tersembunyi, Sarana Bangun Kreasi tumbuh menjadi andalan keluarga Tangerang. 
            </p>
            <p className="text-xs md:text-sm text-zinc-400 font-sans leading-relaxed">
              Kami mempekerjakan tim mandor berpengalaman didukung insinyur sipil yang bersertifikat resmi demi mengontrol setiap takaran semen, jalinan besi kolom, dan kerapian nat lantai granit rumah Anda.
            </p>
          </div>
        </div>
      </section>

      {/* 3. VISI & MISI DENGAN ANIMASI IKON MUNCUL SATU PER SATU */}
      <section className="py-20 bg-zinc-900/40 border-t border-b border-zinc-900 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[10px] font-bold tracking-widest text-orange-500 uppercase">
              KOMPAS UTAMA KAMI
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white md:text-3xl uppercase">
              VISI DAN MISI PERUSAHAAN
            </h2>
            <div className="mx-auto mt-3 h-1 w-20 bg-orange-600 rounded" />
          </div>

          {/* Staggered load animation when in View for Icons */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {/* Visi */}
            <motion.div 
              variants={itemAnimate}
              className="p-8 rounded-xl border border-zinc-800 bg-zinc-900/60 flex flex-col justify-between"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-600/10 border border-orange-500/20 text-orange-500 mb-6">
                  <Target className="h-6 w-6" />
                </div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">VISI KAMI:</h3>
                <p className="mt-4 text-xs text-zinc-400 leading-relaxed font-sans">
                  Menjadi penyedia jasa konstruksi huni dan renovasi rumah tepercaya dengan kualitas struktur paling aman, transparan dalam anggaran, serta unggul dalam inovasi arsitektur di wilayah Banten dan DKI Jakarta.
                </p>
              </div>
            </motion.div>

            {/* Misi 1 */}
            <motion.div 
              variants={itemAnimate}
              className="p-8 rounded-xl border border-zinc-800 bg-zinc-900/60 flex flex-col justify-between"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-600/10 border border-orange-500/20 text-orange-500 mb-6">
                  <Compass className="h-6 w-6" />
                </div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">MISI TEKNIK 1:</h3>
                <p className="mt-4 text-xs text-zinc-400 leading-relaxed font-sans">
                  Menerapkan perhitungan standar sipil SNI komprehensif pada setiap beton fondasi kolong demi menggaransi ketahanan kokoh konstruksi lintas generasi bebas ambles, retak, ataupun bocor parah.
                </p>
              </div>
            </motion.div>

            {/* Misi 2 */}
            <motion.div 
              variants={itemAnimate}
              className="p-8 rounded-xl border border-zinc-800 bg-zinc-900/60 flex flex-col justify-between"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-600/10 border border-orange-500/20 text-orange-500 mb-6">
                  <Sparkles className="h-6 w-6" />
                </div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">MISI LAYANAN 2:</h3>
                <p className="mt-4 text-xs text-zinc-400 leading-relaxed font-sans">
                  Menjunjung transparansi total melalui penyusunan RAB resmi tanpa biaya jebakan tambahan, serta menyediakan pelaporan konstruksi interaktif secara berkala demi ketenangan pikiran klien.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 4. FOUNDER SPOTLIGHT: Ir. Hendra Wijaya (ARTISTIK, FOTO BESAR, QUOTE INSPIRATIF) */}
      <section className="py-24 max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Large portrait image (Left/Desktop) */}
          <div className="lg:col-span-5 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-600/10 to-transparent rounded-2xl pointer-events-none" />
            <OptimizedImage
              src={IMAGES.about.founder}
              alt="Ir. Hendra Wijaya - CEO & Founder Sarana Bangun Kreasi"
              aspectRatio="aspect-[4/5]"
              wrapperClassName="rounded-2xl border border-zinc-800 shadow-2xl max-w-sm mx-auto overflow-hidden block"
            />
            {/* Floating name and role inside photo */}
            <div className="absolute bottom-4 left-4 right-4 z-20 rounded-xl bg-zinc-950/80 px-4 py-3 border border-zinc-800 backdrop-blur-md">
              <span className="text-[10px] font-bold tracking-widest text-orange-500 uppercase block font-mono">
                FOUNDER & CEO
              </span>
              <p className="text-xs font-bold text-white uppercase tracking-wide mt-1">
                Ir. Hendra Wijaya
              </p>
            </div>
          </div>

          {/* Biographical content & inspiring quotation (Right/Desktop) */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <span className="text-[10px] font-bold tracking-widest text-orange-500 uppercase">
                PIMPINAN & PENDIRI UTAMA
              </span>
              <h2 className="mt-2 text-2xl font-black uppercase tracking-tight text-white md:text-3xl leading-tight">
                IR. HENDRA WIJAYA — CEO & FOUNDER
              </h2>
              <div className="mt-3 h-1 w-20 bg-orange-600 rounded" />
            </div>

            {/* Inspiring quotation quote callout styling */}
            <div className="relative rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 md:p-8">
              <Quote className="absolute top-4 right-4 h-12 w-12 text-zinc-800 stroke-[1.5] select-none pointer-events-none" />
              <p className="text-sm md:text-base italic text-zinc-200 font-sans leading-relaxed">
                “Memilih jasa kontraktor pembangunan bukan sekadar menyerahkan rencana bata dan adukan semen. Ini adalah keputusan penyerahan segenap mimpi, tabungan kerja keras, serta keselamatan hidup keluarga Anda kelak. Di Sarana Bangun Kreasi, kami sadar setiap tiang kolom yang kami cor bertindak sebagai pelindung terkuat mimpi Anda.”
              </p>
              <div className="mt-5 border-t border-zinc-800/80 pt-4 flex justify-between items-baseline">
                <span className="text-xs font-bold text-orange-500 tracking-wider">
                  Ir. Hendra Wijaya, S.T., M.T. (CEO)
                </span>
                <span className="text-[10px] font-mono text-zinc-500 uppercase">
                  Alumni Teknik Sipil Utama
                </span>
              </div>
            </div>

            <div className="space-y-4 text-xs md:text-sm text-zinc-400 font-sans leading-relaxed">
              <p>
                Dengan pengalaman lebih dari 15 tahun mengarsiteki dan memimpin ratusan proyek sipil, Ir. Hendra Wijaya mendirikan Sarana Bangun Kreasi untuk memberi pembeda yang nyata di pasar jasa kontraktor konvensional Tangerang. 
              </p>
              <p>
                Beliau menegaskan sistem 'Audit Mandi' mandor berkelanjutan, di mana pengerjaan setiap keramik, sambungan kusen kayu aluminum, instalasi water heater, dan saluran bocor wajib lulus validasi lembar kriteria mutu internal sebelum rumah diserahterimakan kepada konsumen terhormat.
              </p>
            </div>

            <div className="flex gap-4 pt-4 border-t border-zinc-900">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-600/10 text-orange-500">
                  <Shield className="h-4 w-4" />
                </div>
                <span className="text-xs font-bold text-zinc-300 uppercase">15+ Tahun Pengalaman</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-600/10 text-orange-500">
                  <CheckCircle className="h-4 w-4" />
                </div>
                <span className="text-xs font-bold text-zinc-300 uppercase">Bersetifikat Sipil Resmi</span>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

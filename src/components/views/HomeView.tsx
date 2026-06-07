/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Home as HomeIcon, 
  Wrench, 
  PenTool, 
  Compass, 
  Star, 
  MessageSquare, 
  ChevronRight, 
  ShieldCheck, 
  Calendar,
  Layers,
  Award
} from 'lucide-react';
import { IMAGES } from '../../constants/images';
import { SERVICES_DATA, PROJECTS_DATA, TESTIMONIALS_DATA, ARTICLES_DATA, FAQS_DATA } from '../../data';
import OptimizedImage from '../OptimizedImage';
import BeforeAfterSlider from '../BeforeAfterSlider';
import CostCalculator from '../CostCalculator';

interface HomeViewProps {
  onNavigate: (page: string) => void;
  onSelectArticle: (articleId: string) => void;
}

export default function HomeView({ onNavigate, onSelectArticle }: HomeViewProps) {
  // 2-Slide Hero fading slideshow logic
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % IMAGES.heroSlides.length);
    }, 5000); // 5 seconds autoplay fade
    return () => clearInterval(slideInterval);
  }, []);

  // Map icon strings to actual Lucide components
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Home': return <HomeIcon className="h-6 w-6 text-orange-500" />;
      case 'Wrench': return <Wrench className="h-6 w-6 text-orange-500" />;
      case 'PenTool': return <PenTool className="h-6 w-6 text-orange-500" />;
      case 'Compass': return <Compass className="h-6 w-6 text-orange-500" />;
      default: return <HomeIcon className="h-6 w-6 text-orange-500" />;
    }
  };

  return (
    <div id="home-page-view" className="bg-zinc-950 text-white min-h-screen">
      
      {/* 1. HERO SECTION WITH CINEMATIC FADING IMAGES & TEXT CAPS */}
      <section id="hero" className="relative h-[90vh] min-h-[550px] w-full overflow-hidden flex items-center justify-center">
        {/* Background Image Carousel (Smooth Fade, NOT slide) */}
        {IMAGES.heroSlides.map((slideUrl, idx) => (
          <div
            key={idx}
            className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
            style={{ opacity: activeSlide === idx ? 1 : 0 }}
          >
            <img
              src={slideUrl}
              alt={`Slide konstruksi ${idx + 1}`}
              className="absolute inset-0 h-full w-full object-cover scale-105 filter brightness-75 contrast-110"
              referrerPolicy="no-referrer"
            />
          </div>
        ))}

        {/* High contrast charcoal overlay */}
        <div className="absolute inset-0 bg-zinc-950/70 z-10" />

        {/* Foreground Content */}
        <div className="relative z-20 mx-auto max-w-5xl px-4 text-center flex flex-col items-center justify-center h-full">
          {/* Badge Atas */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="rounded-full bg-zinc-900/80 border border-zinc-700/50 backdrop-blur-md px-4 py-1.5 shadow-xl mb-6"
          >
            <span className="text-[10px] md:text-xs font-bold tracking-widest text-orange-500 uppercase">
              “KOKOH, PRESISI, DAN DIBANGUN UNTUK GENERASI.”
            </span>
          </motion.div>

          {/* Judul Utama (Ukuran Sedang, text-xl md:text-3xl lg:text-4xl) */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-2xl md:text-3xl lg:text-4xl font-black uppercase tracking-tight text-white max-w-3xl leading-tight"
          >
            “Wujudkan Rumah Impian Anda dari Nol Hingga Sempurna.”
          </motion.h1>

          {/* Sub-deskripsi (Kecil & Lembut, Italic) */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-6 text-xs md:text-sm italic text-zinc-400 font-sans max-w-2xl leading-relaxed"
          >
            “Kami percaya struktur yang kuat berawal dari perencanaan yang matang. Dari bangun baru hingga renovasi total, kami hadir memastikan setiap sudut hunian Anda kokoh, fungsional, dan bernilai tinggi.”
          </motion.p>

          {/* Tombol CTA (Capsule Oval, transparent, white thin border shifting to amber golden on hover) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-10"
          >
            <a
              id="cta-hero-konsultasi"
              href="https://wa.me/6281315150670?text=Halo%20Sarana%20Bangun%20Kreasi,%20saya%20tertarik%20untuk%20berkonsultasi%20mengenai%20proyek%20konstruksi."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full border-2 border-white px-8 py-3.5 text-xs font-black uppercase tracking-widest text-white backdrop-blur-sm transition-all duration-300 hover:border-orange-500 hover:text-orange-400 hover:shadow-lg hover:shadow-orange-600/10"
            >
              Mulai Konsultasi Proyek →
            </a>
          </motion.div>
        </div>

        {/* Carousel indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2.5">
          {IMAGES.heroSlides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveSlide(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                activeSlide === idx ? 'w-8 bg-orange-600' : 'w-2.5 bg-zinc-600'
              }`}
              title={`Slide ke-${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* 2. SERVICES HIGHLIGHT (4-Column Grid Layout) */}
      <section id="services-highlight" className="py-20 px-4 md:px-8 border-t border-zinc-900 bg-zinc-950">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <span className="text-[10px] font-bold tracking-widest text-orange-500 uppercase">
              LAYANAN UNGGULAN KAMI
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white md:text-3xl lg:text-4xl uppercase">
              SOLUSI KONSTRUKSI TERPADU
            </h2>
            <div className="mx-auto mt-3 h-1 w-20 bg-orange-600 rounded" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES_DATA.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 flex flex-col justify-between transition-all duration-300 hover:border-orange-500/50 hover:bg-zinc-900 hover:shadow-xl hover:shadow-black/50"
              >
                <div>
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-600/10 border border-orange-500/20 text-orange-500 transition-all duration-300 group-hover:bg-orange-600 group-hover:text-white">
                    {getServiceIcon(service.iconName)}
                  </div>
                  <h3 className="text-base font-bold text-white tracking-wider uppercase group-hover:text-orange-500 transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-xs text-zinc-400 leading-relaxed font-sans line-clamp-4">
                    {service.description}
                  </p>
                </div>
                
                <div className="mt-6 pt-4 border-t border-zinc-800/60 flex items-center justify-between">
                  <button
                    onClick={() => onNavigate('services')}
                    className="text-[10px] font-bold uppercase tracking-wider text-orange-500 hover:text-orange-400 flex items-center gap-1.5 transition-colors"
                  >
                    Detail Fitur
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 border border-zinc-800 px-6 py-3 text-xs font-bold tracking-widest text-zinc-300 hover:text-white hover:bg-zinc-800 transition-all uppercase"
            >
              Lihat Rincian Seluruh Jasa
              <ArrowRight className="h-4 w-4 text-orange-500" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. PROJECT SHORTCUT WITH BEFORE/AFTER SLIDER COMPONENT */}
      <section id="project-shortcut" className="py-20 px-4 md:px-8 bg-zinc-900/30 border-t border-zinc-900">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column: Visual description & text */}
            <div className="space-y-6">
              <span className="text-[10px] font-bold tracking-widest text-orange-500 uppercase">
                BUKTI HASIL KERJA (PORTOFOLIO)
              </span>
              <h2 className="text-2xl font-extrabold tracking-tight text-white md:text-3xl lg:text-4xl uppercase leading-tight">
                KOMPARASI NYATA SEBELUM & SESUDAH KONSTRUKSI
              </h2>
              <div className="h-1 w-20 bg-orange-600 rounded" />
              <p className="text-xs md:text-sm text-zinc-400 leading-relaxed font-sans">
                Kepercayaan klien kami bangun dari hasil proyek yang presisi. Gunakan widget slider interaktif di samping untuk membandingkan secara langsung kualitas pengerjaan renovasi rumah yang dikerjakan oleh tim ahli kayu, besi, batu, dan elektrikal kami.
              </p>
              
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-600/10 text-orange-500">
                    <ShieldCheck className="h-3.5 w-3.5" />
                  </div>
                  <span className="text-xs font-semibold text-zinc-300">Presisi Estetika Sudut & Fasad</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-600/10 text-orange-500">
                    <Layers className="h-3.5 w-3.5" />
                  </div>
                  <span className="text-xs font-semibold text-zinc-300">Material Kelas Eksklusif Ber-SNI</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-600/10 text-orange-500">
                    <Award className="h-3.5 w-3.5" />
                  </div>
                  <span className="text-xs font-semibold text-zinc-300">Struktur Kokoh Kuat Tahan Gempa</span>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => onNavigate('projects')}
                  className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-6 py-3.5 text-xs font-bold tracking-widest text-white hover:bg-orange-700 transition-all uppercase shadow-lg shadow-orange-600/15"
                >
                  Lihat Semua Proyek
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right Column: Before After Interactive slider */}
            <div className="w-full">
              <BeforeAfterSlider
                id="home-before-after"
                beforeSrc={IMAGES.portfolioBefore}
                afterSrc={IMAGES.portfolioAfter}
                beforeAlt="Sebelum Renovasi Struktur"
                afterAlt="Sudut Hasil Rumah Nyata"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. ESTIMATOR BIAYA RAB HOMEPAGE */}
      <section id="homepage-rab-calculator" className="py-20 px-4 md:px-8 border-t border-zinc-900 bg-zinc-950">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <span className="text-[10px] font-bold tracking-widest text-orange-500 uppercase">
              TRANSPARANSI BUDGET
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white md:text-3xl lg:text-4xl uppercase">
              KALKULATOR RAB KASAR
            </h2>
            <div className="mx-auto mt-3 h-1 w-20 bg-orange-600 rounded" />
          </div>

          <div className="mx-auto max-w-4xl">
            <CostCalculator />
          </div>
        </div>
      </section>

      {/* 5. CLIENT TESTIMONIALS (Stack vertically up to 3 on mobile layout) */}
      <section id="testimonials" className="py-20 px-4 md:px-8 border-t border-zinc-900 bg-zinc-900/20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <span className="text-[10px] font-bold tracking-widest text-orange-500 uppercase">
              KEPUASAN PELANGGAN
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white md:text-3xl lg:text-4xl uppercase">
              APA KATA KLIEN KAMI
            </h2>
            <div className="mx-auto mt-3 h-1 w-20 bg-orange-600 rounded" />
          </div>

          {/* Testimonial List - rendered structured vertically on mobile, grid on desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {TESTIMONIALS_DATA.slice(0, 3).map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="rounded-xl border border-zinc-800 bg-zinc-900 p-6 shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-orange-500 text-orange-500" />
                    ))}
                  </div>
                  <p className="text-xs md:text-sm text-zinc-300 italic font-sans leading-relaxed">
                    "{item.text}"
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-white uppercase tracking-wider">{item.name}</p>
                    <p className="text-[10px] text-zinc-500 font-medium tracking-tight uppercase">{item.role}</p>
                  </div>
                  <span className="rounded bg-zinc-950 px-2 py-0.5 text-[9px] font-bold text-orange-500 uppercase">
                    {item.location}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BRIEF HOME ARTIKEL SECTION (Up to 3, Indonesia languages) */}
      <section id="home-articles" className="py-20 px-4 md:px-8 border-t border-zinc-900 bg-zinc-950">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
            <div>
              <span className="text-[10px] font-bold tracking-widest text-orange-500 uppercase">
                EDUKASI ARSITEKTUR & TEKNIK SPIIL
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white md:text-3xl uppercase">
                ARTIKEL & TIPS DARI AHLI
              </h2>
              <div className="mt-3 h-1 w-20 bg-orange-600 rounded" />
            </div>

            <button
              onClick={() => onNavigate('faq')}
              className="mt-4 md:mt-0 text-[10px] font-bold uppercase tracking-widest text-orange-500 hover:text-orange-400 flex items-center gap-2 transition-transform hover:translate-x-1"
            >
              Kunjungi Pusat FAQ Kami
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ARTICLES_DATA.slice(0, 3).map((article) => (
              <article
                key={article.id}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900"
              >
                <div className="cursor-pointer" onClick={() => onSelectArticle(article.id)}>
                  <OptimizedImage
                    src={article.imageUrl}
                    alt={article.title}
                    aspectRatio="aspect-video"
                  />
                  <div className="p-5">
                    <div className="flex items-center gap-3 text-[10px] font-semibold text-zinc-400 uppercase tracking-widest font-mono">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-orange-500" />
                        {article.date}
                      </span>
                      <span>•</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="mt-3 text-sm font-bold text-white tracking-wide uppercase group-hover:text-orange-500 transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 text-xs text-zinc-400 font-sans leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2">
                  <button
                    onClick={() => onSelectArticle(article.id)}
                    className="text-[10px] font-bold uppercase tracking-widest text-orange-500 hover:text-orange-400 flex items-center gap-1.5 transition-colors"
                  >
                    Mulai Membaca
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => onNavigate('faq')} // Navigate to central accordion with many insights
              className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-6 py-3 text-xs font-bold tracking-widest text-white hover:bg-orange-700 transition-all uppercase"
            >
              Lihat Tanya Jawab (FAQ)
            </button>
          </div>
        </div>
      </section>

      {/* 7. DYNAMIC ACCURATE BRIEF HOME FAQ COMPONENT */}
      <section id="home-faq" className="py-20 px-4 md:px-8 border-t border-zinc-900 bg-zinc-900/10">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <span className="text-[10px] font-bold tracking-widest text-orange-500 uppercase">
              TANYA JAWAB (FAQ) REKAP
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white md:text-3xl uppercase">
              PERTANYAAN PALING SERING DIAJUKAN
            </h2>
            <div className="mx-auto mt-3 h-1 w-20 bg-orange-600 rounded" />
          </div>

          <div className="space-y-4">
            {FAQS_DATA.slice(0, 3).map((item) => {
              const [isOpen, setIsOpen] = useState(false);
              return (
                <div 
                  key={item.id} 
                  className="rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden"
                >
                  <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full text-left p-5 flex justify-between items-center bg-zinc-900 text-white font-bold text-xs uppercase tracking-wide hover:bg-zinc-800/80 transition-colors"
                  >
                    <span>{item.question}</span>
                    <span className="text-orange-500 text-base font-bold">
                      {isOpen ? '—' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="p-5 pt-0 text-xs text-zinc-400 bg-zinc-900 border-t border-zinc-800/40 leading-relaxed font-sans">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => onNavigate('faq')}
              className="text-[10px] font-bold uppercase tracking-wider text-orange-500 hover:text-orange-400 inline-flex items-center gap-1.5 transition-all"
            >
              Lihat Seluruh Kategori FAQ →
            </button>
          </div>
        </div>
      </section>

      {/* 8. CENTRAL CALL-TO-ACTION SECTION (CTA) */}
      <section id="home-cta" className="relative py-20 px-4 md:px-8 bg-gradient-to-r from-zinc-950 to-orange-950/20 border-t border-zinc-900">
        <div className="absolute inset-x-0 bottom-0 top-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.06)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <MessageSquare className="h-10 w-10 text-orange-500 mx-auto mb-6" />
          <h2 className="text-2xl font-black uppercase tracking-tight text-white md:text-3xl lg:text-4xl">
            SIAP MEMPUNYAI RUMAH KOKOH & INDAH?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-xs md:text-sm text-zinc-400 font-sans leading-relaxed">
            Konsultasikan rancangan denah, estimasi harga bahan baku besi dan beton, serta jadwal survei lokasi secara gratis bersama insinyur profesional Sarana Bangun Kreasi.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
            <a
              href="https://wa.me/6281315150670?text=Halo%20Sarana%20Bangun%20Kreasi,%20saya%20ingin%20konsultasi%20mengenai%20rencana%20pembangunan/renovasi%20rumah."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-8 py-4 text-xs font-bold tracking-widest text-white uppercase shadow-lg shadow-orange-600/20 transition-all hover:bg-orange-700"
            >
              CHAT WHATSAPP SEKARANG
            </a>
            <button
              onClick={() => onNavigate('contact')}
              className="flex items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-8 py-4 text-xs font-bold tracking-widest text-zinc-300 uppercase transition-all hover:bg-zinc-800 hover:text-white"
            >
              ISI DOKUMEN SURVEI
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}

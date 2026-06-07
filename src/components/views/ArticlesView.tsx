/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { BookOpen, Calendar, Clock, ArrowLeft, ArrowRight, Share2, PhoneCall } from 'lucide-react';
import { ARTICLES_DATA } from '../../data';
import OptimizedImage from '../OptimizedImage';

interface ArticlesViewProps {
  selectedArticleId: string | null;
  onSelectArticle: (articleId: string | null) => void;
  onNavigate: (page: string) => void;
}

export default function ArticlesView({ selectedArticleId, onSelectArticle, onNavigate }: ArticlesViewProps) {
  
  // Find current active article if selected
  const activeArticle = ARTICLES_DATA.find(a => a.id === selectedArticleId);

  // Deep dive view of a single article
  if (activeArticle) {
    return (
      <div id="single-article-view" className="bg-zinc-950 text-white min-h-screen py-12 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Back button */}
          <button
            onClick={() => onSelectArticle(null)}
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 border border-zinc-800 px-5 py-3 text-xs font-bold uppercase tracking-wider text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4 text-orange-500" />
            Kembali ke Daftar Artikel
          </button>

          {/* Article Header info */}
          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-3 text-xs font-bold text-zinc-400 uppercase tracking-widest font-mono">
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-orange-500" />
                {activeArticle.date}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-orange-500" />
                {activeArticle.readTime}
              </span>
            </div>

            <h1 className="text-2xl md:text-4xl font-extrabold uppercase tracking-tight text-white leading-tight">
              {activeArticle.title}
            </h1>
            <div className="h-1.5 w-24 bg-orange-600 rounded" />
          </div>

          {/* Cover image optimized for prevenir CLS */}
          <div className="mb-10 rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl">
            <OptimizedImage
              src={activeArticle.imageUrl}
              alt={activeArticle.title}
              aspectRatio="aspect-[21/9]"
            />
          </div>

          {/* Content panel */}
          <div className="prose prose-invert max-w-none text-zinc-300 text-xs md:text-sm leading-relaxed space-y-6 font-sans">
            {activeArticle.content.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="whitespace-pre-line">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Article Footer actions */}
          <div className="mt-12 pt-8 border-t border-zinc-850 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center gap-3 text-[10px] text-zinc-500 font-bold uppercase tracking-wide">
              <span>PENULIS: TIM EDUKASI SBK</span>
              <span>•</span>
              <span>MUTU STRUKTUR TERBAIK</span>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={`https://wa.me/6281315150670?text=Halo%20Sarana%20Bangun%20Kreasi,%20saya%20baru%20saja%20membaca%20artikel%20"${encodeURIComponent(activeArticle.title)}"%20dan%20tertarik%20mencari%20kejelasan%20lebih%20lanjut.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-xs font-bold uppercase tracking-widest text-white hover:bg-orange-700 transition"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                Diskusikan Topik ini di WA
              </a>
              
              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Tautan artikel berhasil disalin ke papan klip!');
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-3 text-xs font-bold uppercase tracking-widest text-zinc-300 hover:text-white transition"
              >
                <Share2 className="h-3.5 w-3.5 text-orange-500" />
                Bagikan Artikel
              </button>
            </div>
          </div>

          {/* Related recommendation teaser */}
          <div className="mt-16 bg-zinc-90 w-full rounded-2xl border border-zinc-800 p-8 shadow-xl">
            <h3 className="text-xs uppercase font-extrabold tracking-widest text-white mb-4">REKOMENDASI ARTIKEL LAIN</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ARTICLES_DATA.filter(a => a.id !== activeArticle.id).slice(0, 2).map(item => (
                <div 
                  key={item.id} 
                  className="p-4 rounded-xl border border-zinc-850 bg-zinc-950/80 cursor-pointer hover:border-orange-500/20 transition-all"
                  onClick={() => onSelectArticle(item.id)}
                >
                  <p className="text-[10px] font-mono text-zinc-500">{item.date}</p>
                  <h4 className="text-xs font-extrabold uppercase text-white mt-1 line-clamp-2 hover:text-orange-500 transition-colors">
                    {item.title}
                  </h4>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    );
  }

  // Multi listing of all 5 articles
  return (
    <div id="articles-page-view" className="bg-zinc-950 text-white min-h-screen">
      
      {/* 1. HEADER */}
      <section className="relative py-20 bg-zinc-900 border-b border-zinc-850 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.03)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center">
          <motion.span
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block rounded-full bg-orange-600/10 px-3 py-1 text-xs font-bold tracking-widest text-orange-500 uppercase border border-orange-500/20"
          >
            EDUKASI PEMBANGUNAN
          </motion.span>
          
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-3xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight"
          >
            PUSTAKA INSIGHT ARSITEKTUR & SIPIL
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-4 max-w-2xl text-xs md:text-sm text-zinc-400 font-sans leading-relaxed uppercase"
          >
            Koleksi artikel penulisan mandiri karya tim arsitek dan insinyur kami untuk memandu Anda merencanakan hunian idaman kokoh presisi.
          </motion.p>
        </div>
      </section>

      {/* 2. ARTICLES GRID LIST (5 ITEMS) */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ARTICLES_DATA.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900 hover:border-orange-500/30 transition-all duration-300"
            >
              <div className="cursor-pointer" onClick={() => onSelectArticle(article.id)}>
                <OptimizedImage
                  src={article.imageUrl}
                  alt={article.title}
                  aspectRatio="aspect-video"
                />
                
                <div className="p-6">
                  <div className="flex items-center gap-3 text-[10px] font-bold text-zinc-400 tracking-widest uppercase font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-orange-500" />
                      {article.date}
                    </span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="mt-3 text-sm font-black text-white uppercase tracking-normal leading-snug group-hover:text-orange-500 transition-colors line-clamp-2">
                    {article.title}
                  </h3>

                  <p className="mt-2 text-xs text-zinc-400 leading-relaxed font-sans line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <button
                  onClick={() => onSelectArticle(article.id)}
                  className="text-[10px] font-bold uppercase tracking-widest text-orange-500 hover:text-orange-400 flex items-center gap-1 transition-colors"
                >
                  Selengkapnya
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* 3. FOOTER TRUST CARD */}
      <section className="py-20 border-t border-zinc-900 bg-zinc-900/10 px-4">
        <div className="max-w-4xl mx-auto rounded-3xl border border-zinc-800 bg-zinc-900 p-8 text-center flex flex-col items-center">
          <BookOpen className="h-10 w-10 text-orange-500 mb-4 animate-pulse" />
          <h2 className="text-lg md:text-xl font-extrabold uppercase text-white">REVISI ATAU KREASI DESAIN BEBAS RAGU</h2>
          <p className="mt-2 text-xs md:text-sm text-zinc-400 font-sans leading-relaxed max-w-xl">
            Terapkan ilmu di atas dalam pembangunan nyata rumah tinggal atau perkantoran anda di Tangerang Banten, dipandu konsultasi ahli sipil berlisensi kami.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange-600 px-6 py-3 text-xs font-bold tracking-widest text-white uppercase hover:bg-orange-700 shadow-xl shadow-orange-600/15"
          >
            KONSULTASIKAN SEKARANG JUGA
          </button>
        </div>
      </section>

    </div>
  );
}

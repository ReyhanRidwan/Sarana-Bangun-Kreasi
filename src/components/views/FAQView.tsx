/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, Layers, Coins, Hourglass, ArrowDown, ChevronDown, Check } from 'lucide-react';
import { FAQS_DATA } from '../../data';
import { FAQItem } from '../../types';

export default function FAQView() {
  const [selectedCategory, setSelectedCategory] = useState<'semua' | 'layanan' | 'biaya' | 'waktu'>('semua');
  const [openFaqIds, setOpenFaqIds] = useState<string[]>([]);

  const toggleFaq = (id: string) => {
    if (openFaqIds.includes(id)) {
      setOpenFaqIds(openFaqIds.filter((faqId) => faqId !== id));
    } else {
      setOpenFaqIds([...openFaqIds, id]);
    }
  };

  const filteredFaqs = FAQS_DATA.filter(
    (item) => selectedCategory === 'semua' || item.category === selectedCategory
  );

  return (
    <div id="faq-page-view" className="bg-zinc-950 text-white min-h-screen">
      
      {/* 1. HERO HEADER */}
      <section className="relative py-20 bg-zinc-900 border-b border-zinc-850 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.03)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center">
          <motion.span
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block rounded-full bg-orange-600/10 px-3 py-1 text-xs font-bold tracking-widest text-orange-500 uppercase border border-orange-500/20"
          >
            PUSAT WAWANCARA & EDUKASI
          </motion.span>
          
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-3xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight"
          >
            TANYA JAWAB DAN AKORDION
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-4 max-w-2xl text-xs md:text-sm text-zinc-400 font-sans leading-relaxed uppercase"
          >
            Penjelasan transparan seputar kategori layanan teknis, rencana anggaran biaya (RAB), spesifikasi besi baja, dan jaminan timeline pengerjaan.
          </motion.p>
        </div>
      </section>

      {/* 2. CATEGORY SELECTOR TABS (Minimalist with Orange accent) */}
      <section className="py-12 max-w-4xl mx-auto px-4">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {[
            { id: 'semua', label: 'SEMUA PERTANYAAN', icon: <HelpCircle className="h-4 w-4" /> },
            { id: 'layanan', label: 'KATEGORI LAYANAN', icon: <Layers className="h-4 w-4" /> },
            { id: 'biaya', label: 'BIAYA & ANGGARAN', icon: <Coins className="h-4 w-4" /> },
            { id: 'waktu', label: 'WAKTU PENGERJAAN', icon: <Hourglass className="h-4 w-4" /> }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-bold tracking-wider transition-all uppercase ${
                selectedCategory === cat.id
                  ? 'border-orange-500 bg-orange-600 text-white shadow-lg shadow-orange-600/10'
                  : 'border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700 hover:text-white'
              }`}
            >
              {cat.icon}
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* 3. INTERACTIVE ACCORDION LIST */}
      <section className="pb-24 max-w-4xl mx-auto px-4">
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredFaqs.map((item, idx) => {
              const isOpen = openFaqIds.includes(item.id);
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen ? 'border-orange-500/50 bg-zinc-900 shadow-xl' : 'border-zinc-800 bg-zinc-900/40'
                  }`}
                >
                  {/* Trigger Button bar */}
                  <button
                    onClick={() => toggleFaq(item.id)}
                    className="w-full text-left p-6 flex justify-between items-start gap-4 text-white font-extrabold text-[12px] md:text-xs uppercase tracking-wider"
                  >
                    <span className="flex items-start gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-zinc-950 text-orange-500 border border-zinc-800 font-mono text-[9px] font-bold">
                        Q{idx + 1}
                      </span>
                      <span className="leading-tight pt-1">{item.question}</span>
                    </span>

                    <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-950 border border-zinc-850 text-orange-500 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-orange-500 border-orange-500/30' : ''
                    }`}>
                      <ChevronDown className="h-3 w-3" />
                    </span>
                  </button>

                  {/* Expandable answer panel */}
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      transition={{ duration: 0.25 }}
                      className="border-t border-zinc-800/60 bg-zinc-950 p-6"
                    >
                      <p className="text-xs md:text-sm text-zinc-400 font-sans leading-relaxed">
                        {item.answer}
                      </p>

                      <div className="mt-4 pt-4 border-t border-zinc-900/60 flex items-center justify-between text-[10px] text-zinc-500 uppercase font-bold">
                        <span className="inline-flex items-center gap-1">
                          <Check className="h-3.5 w-3.5 text-orange-500" />
                          Jawaban Tervalidasi Insinyur
                        </span>
                        <span className="bg-orange-500/10 px-2 py-0.5 rounded text-[9px] font-semibold text-orange-500 tracking-widest leading-loose">
                          Kategori: {item.category}
                        </span>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>

          {filteredFaqs.length === 0 && (
            <div className="text-center py-16 border border-zinc-900 rounded-2xl">
              <p className="text-xs text-zinc-500 font-bold uppercase">Tidak ada pertanyaan yang sesuai dengan filter.</p>
            </div>
          )}
        </div>
      </section>

      {/* 4. OTHER QUESTIONS SECTION */}
      <section className="py-20 border-t border-zinc-900 bg-zinc-950 px-4">
        <div className="max-w-3xl mx-auto rounded-3xl border border-zinc-850 bg-zinc-900 p-8 text-center flex flex-col items-center">
          <h2 className="text-lg md:text-xl font-extrabold uppercase tracking-tight text-white">
            MASIH MEMILIKI PERTANYAAN LAIN?
          </h2>
          <p className="mt-2 text-xs md:text-sm text-zinc-400 font-sans leading-relaxed max-w-xl mx-auto">
            Grup Customer Care Sarana Bangun Kreasi siap menjawab segala keraguan Anda seputar perizinan PBG/IMB tetangga, kecocokan pondasi rawa air, maupun survei kelayakan beton.
          </p>

          <a
            href="https://wa.me/6281315150670?text=Halo%2520Sarana%2520Bangun%2520Kreasi,%2520saya%2520ingin%2520tanya%2520mengenai%2520proses%2520izin%2520membangun%2520rumah%2520dan%2520survei."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 py-3.5 text-xs font-bold tracking-widest text-white uppercase shadow-lg shadow-orange-600/15"
          >
            Tanya Admin di WhatsApp
          </a>
        </div>
      </section>

    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, Check, AlertCircle, FileText, Smartphone } from 'lucide-react';

export default function CostCalculator() {
  const [area, setArea] = useState<number>(100);
  const [floors, setFloors] = useState<number>(2);
  const [quality, setQuality] = useState<'standard' | 'medium' | 'premium'>('medium');

  // Rates in IDR per m2
  const baseRates = {
    standard: 3500000,
    medium: 4500000,
    premium: 5800000
  };

  // Structural difficulty multipliers based on floors
  const floorMultipliers: Record<number, number> = {
    1: 1.0,
    2: 1.12, // slightly higher due to heavy structural foundations & concrete plates
    3: 1.25  // higher due to column sizes, casting, scaffolding safety
  };

  const currentBaseRate = baseRates[quality];
  const multiplier = floorMultipliers[floors] || 1.0;
  const ratePerM2 = currentBaseRate * multiplier;
  const totalCost = area * ratePerM2;

  // Breakdown percentages
  const breakdowns = [
    { name: 'Pondasi & Struktur Beton Bertulang (35%)', percentage: 0.35, color: 'bg-orange-500' },
    { name: 'Pekerjaan Dinding, Kusen & Fasad (20%)', percentage: 0.20, color: 'bg-zinc-400' },
    { name: 'Rangka Atap Baja Ringan & Plafon (15%)', percentage: 0.15, color: 'bg-zinc-600' },
    { name: 'Pekerjaan Finishing (Lantai Granit & Cat) (18%)', percentage: 0.18, color: 'bg-amber-600' },
    { name: 'Instalasi Mekanikal, Elektrikal & Plambing (12%)', percentage: 0.12, color: 'bg-zinc-500' },
  ];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(value);
  };

  return (
    <div id="calculator-rab" className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 md:p-8 shadow-2xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-600/20 text-orange-500">
          <Calculator className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-xl font-bold tracking-tight text-white uppercase">
            Estimator RAB Konstruksi Kasar
          </h3>
          <p className="text-xs text-zinc-400 leading-tight uppercase">
            Hitung anggaran perkiraan pembangunan rumah Anda dalam hitungan detik.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form controls (Left 5 Columns on Desktop) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Luas Bangunan */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label htmlFor="area-input" className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                Luas Bangunan (m²)
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  id="area-text-input"
                  type="number"
                  min="30"
                  max="1000"
                  value={area}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    setArea(isNaN(val) ? 30 : Math.max(30, Math.min(1000, val)));
                  }}
                  className="w-20 rounded bg-zinc-950 border border-zinc-800 px-2 py-0.5 text-center text-xs font-mono font-bold text-orange-500 focus:outline-none focus:border-orange-500"
                />
                <span className="text-xs text-zinc-400">m²</span>
              </div>
            </div>
            
            <input
              id="area-range-input"
              type="range"
              min="30"
              max="1000"
              step="5"
              value={area}
              onChange={(e) => setArea(parseInt(e.target.value))}
              className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-zinc-800 accent-orange-600 focus:outline-none"
            />
            <div className="flex justify-between text-[10px] text-zinc-500 font-mono">
              <span>30 m²</span>
              <span>100 m² (Sedang)</span>
              <span>500 m²</span>
              <span>1000 m²</span>
            </div>
          </div>

          {/* Jumlah Lantai */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
              Jumlah Lantai Bangunan
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setFloors(num)}
                  className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all ${
                    floors === num
                      ? 'border-orange-500 bg-orange-600/10 text-orange-500 shadow-md shadow-orange-600/5'
                      : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700 hover:text-white'
                  }`}
                >
                  {num} Lantai
                </button>
              ))}
            </div>
          </div>

          {/* Kualitas Material */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
              Kualitas Spesifikasi Material
            </label>
            <div className="space-y-2.5">
              {[
                {
                  id: 'standard',
                  name: 'Standar Ekonomis',
                  rate: '3.5 JT / m²',
                  desc: 'Pondasi cakar ayam, dinding bata hias plester aci, semen SNI, cat interior ramah budget, lantai keramik lokal, kusen kayu lokal.'
                },
                {
                  id: 'medium',
                  name: 'Medium Premium (Rekomendasi)',
                  rate: '4.5 JT / m²',
                  desc: 'Beton bertulang kokoh, bata hebel/merah kualitas SNI tebal, cat eksterior weatherproof premium, lantai granit tile 60x60, kusen aluminium tebal.'
                },
                {
                  id: 'premium',
                  name: 'Mewah / Premium High-End',
                  rate: '5.8 JT / m²',
                  desc: 'Mini pile pancang/beton mutu tinggi, bata merah press pilihan, lantai marmer/granit slab impor, jendela kaca tempered, sanitary Toto luxury, cat weatherproof Jotun.'
                }
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setQuality(item.id as any)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 ${
                    quality === item.id
                      ? 'border-orange-500 bg-orange-600/5 ring-1 ring-orange-500/20'
                      : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-800 hover:bg-zinc-900/50'
                  }`}
                >
                  <div className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                    quality === item.id ? 'border-orange-500 bg-orange-500 text-white' : 'border-zinc-700'
                  }`}>
                    {quality === item.id && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                  </div>
                  <div>
                    <div className="flex justify-between items-baseline gap-2">
                      <span className={`text-xs font-bold uppercase tracking-wider ${quality === item.id ? 'text-white' : 'text-zinc-300'}`}>
                        {item.name}
                      </span>
                      <span className="text-[11px] font-mono font-bold text-orange-500 bg-orange-500/10 px-1.5 py-0.5 rounded">
                        {item.rate}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-zinc-400">
                      {item.desc}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results details (Right 7 Columns on Desktop) */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6 p-4 md:p-6 rounded-xl bg-zinc-950 border border-zinc-800">
          <div>
            <span className="text-[9px] font-bold tracking-widest text-zinc-400 uppercase">
              ESTIMASI TOTAL ANGGARAN
            </span>

            <div className="mt-2.5">
              <p className="text-xs text-zinc-400 font-medium">Perkiraan Biaya per m²:</p>
              <p className="text-xl font-mono font-extrabold text-white md:text-2xl mt-0.5">
                {formatCurrency(ratePerM2)} <span className="text-xs text-zinc-400 font-sans font-normal">/ m²</span>
              </p>
            </div>

            <div className="mt-4 pt-4 border-t border-zinc-800 bg-orange-600/5 rounded-xl p-4 border border-orange-500/10">
              <p className="text-xs text-orange-500 font-bold uppercase tracking-wider">TOTAL ESTIMASI KASAR:</p>
              <div className="mt-1 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <span className="text-3xl font-mono font-black tracking-tight text-orange-500 md:text-4xl">
                  {formatCurrency(totalCost)}
                </span>
                <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-tight">
                  TIDAK MENGIKAT *
                </span>
              </div>
            </div>

            {/* Breakdown progress bars */}
            <div className="mt-6 space-y-4">
              <p className="text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">
                Rekomendasi Alokasi Dana per Konstruksi:
              </p>
              <div className="space-y-3 font-medium">
                {breakdowns.map((b, idx) => {
                  const bCost = totalCost * b.percentage;
                  return (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-zinc-300">{b.name}</span>
                        <span className="font-mono text-zinc-400">{formatCurrency(bCost)}</span>
                      </div>
                      <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${b.percentage * 100}%` }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          className={`h-full ${b.color}`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* CTA & Disclaimer */}
          <div className="pt-6 border-t border-zinc-800">
            <div className="flex gap-2.5 p-3 rounded-lg bg-zinc-900 border border-zinc-800 text-[11px] text-zinc-400 items-start leading-relaxed mb-4">
              <AlertCircle className="h-4 w-4 text-orange-500 shrink-0 mt-0.5 animate-pulse" />
              <p>
                * Kalkulasi RAB ini merupakan taksiran awal konstruksi kasar. Biaya final aslinya dipengaruhi oleh layout desain arsitektur, keadaan riil struktur tanah di lokasi Tangerang Jabodetabek, dan fluktuasi harga bursa komoditas material bangunan.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`https://wa.me/6281315150670?text=Halo%20Sarana%20Bangun%20Kreasi,%20saya%20sudah%20mencoba%20kalkulator%20RAB%20kasar.%20Ingin%20bertanya%20mengenai%20proyek%20pembangunan%20dengan%20Luas%20${area}m2,%20${floors}%20Lantai,%20Kualitas%20${quality}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 py-3.5 text-xs font-bold tracking-widest text-white uppercase shadow-lg shadow-orange-600/10 hover:bg-orange-700 w-full transition-all text-center"
              >
                <Smartphone className="h-4 w-4" />
                Konsultasikan RAB di WA
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="flex items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-3.5 text-xs font-bold tracking-widest text-zinc-300 uppercase transition-all hover:bg-zinc-800 hover:text-white"
              >
                <FileText className="h-4 w-4" />
                Simpan / Print PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

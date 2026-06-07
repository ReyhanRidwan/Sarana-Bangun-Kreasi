/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { MapPin, Phone, ExternalLink, Navigation } from 'lucide-react';

export default function GoogleMapSection() {
  const address = "Pondok Bahar Raya No.16 blok F, RT.001/RW.007, Pd. Bahar, Kec. Karang Tengah, Kota Tangerang, Banten 15159";
  const mapQueryUrl = `https://maps.google.com/maps?q=Pondok+Bahar+Raya+No.16+blok+F+Tangerang&t=&z=16&ie=UTF8&iwloc=&output=embed`;
  const externalMapUrl = `https://www.google.com/maps/search/?api=1&query=Pondok+Bahar+Raya+No.16+blok+F+Tangerang+Banten`;

  return (
    <section id="interactive-map-section" className="relative border-t border-zinc-800 bg-zinc-950 py-16 px-4 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center md:text-left">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block rounded-full bg-orange-600/10 px-3 py-1 text-xs font-semibold tracking-widest text-orange-500 uppercase"
          >
            LOKASI KANTOR UTAMA
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-2 text-2xl font-extrabold tracking-tight text-white md:text-3xl lg:text-4xl"
          >
            PETA INTERAKTIF KAMI
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-2 max-w-2xl text-xs text-zinc-400 md:text-sm md:mx-0"
          >
            Kunjungi workshop dan kantor kami untuk berkonsultasi mengenai rencana pembangunan atau renovasi rumah Anda secara langsung.
          </motion.p>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl">
          {/* Main Map Container */}
          <div className="grid grid-cols-1 lg:grid-cols-3">
            {/* Map Frame (Left 2 Columns) */}
            <div className="relative min-h-[350px] lg:col-span-2 lg:min-h-[480px]">
              <iframe
                id="gmaps-iframe"
                title="Google Maps Sarana Bangun Kreasi"
                className="absolute inset-0 h-full w-full grayscale invert opacity-90 contrast-125 saturate-50 transition-all duration-300 hover:grayscale-0 hover:invert-0 hover:opacity-100"
                src={mapQueryUrl}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              
              {/* Interactive pin floating banner on visual loader */}
              <div className="absolute top-4 left-4 pointer-events-none rounded-md bg-zinc-950/80 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md flex items-center gap-1.5 border border-zinc-800 shadow">
                <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
                Interaktif: Tarik atau Zoom Peta
              </div>
            </div>

            {/* Address Details card (Right 1 Column) */}
            <div className="flex flex-col justify-between bg-zinc-900 p-8 lg:p-10 border-t lg:border-t-0 lg:border-l border-zinc-800">
              <div>
                <h3 className="text-xl font-bold tracking-tight text-white uppercase">
                  Sarana Bangun Kreasi
                </h3>
                <p className="mt-2 text-xs text-zinc-400 leading-relaxed uppercase">
                  KOKOH, PRESISI, DAN DIBANGUN UNTUK GENERASI.
                </p>

                <div className="mt-8 space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-600/10 text-orange-500 border border-orange-500/20">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-zinc-300 uppercase">Alamat Kantor</p>
                      <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                        {address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-600/10 text-orange-500 border border-orange-500/20">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-zinc-300 uppercase">Hubungi WhatsApp</p>
                      <a 
                        href="https://wa.me/6281315150670" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="mt-1 inline-block text-sm font-semibold text-orange-500 hover:text-orange-400 transition-colors"
                      >
                        +62 813-1515-0670
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-zinc-800 space-y-3">
                <a
                  href={externalMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 py-3 text-xs font-bold tracking-widest text-white uppercase shadow-lg shadow-orange-600/20 transition-all hover:bg-orange-700 hover:shadow-orange-600/30"
                >
                  <Navigation className="h-4 w-4" />
                  Petunjuk Arah Google Maps
                </a>
                <a
                  href="https://wa.me/6281315150670?text=Halo%20Sarana%20Bangun%20Kreasi,%20saya%20tertarik%20untuk%20konsultasi%20mengenai%20proyek%20konstruksi."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-800/50 px-4 py-3 text-xs font-bold tracking-widest text-zinc-300 uppercase transition-all hover:bg-zinc-800 hover:text-white"
                >
                  Tanya Jadwal Survei
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

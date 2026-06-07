/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  Phone, 
  MapPin, 
  Mail, 
  Clock, 
  ChevronRight, 
  Hammer, 
  Award, 
  ShieldCheck 
} from 'lucide-react';

import { IMAGES } from './constants/images';
import ScrollToTop from './components/ScrollToTop';
import GoogleMapSection from './components/GoogleMapSection';

// Modular view imports
import HomeView from './components/views/HomeView';
import ProjectsView from './components/views/ProjectsView';
import ServicesView from './components/views/ServicesView';
import AboutView from './components/views/AboutView';
import FAQView from './components/views/FAQView';
import ContactView from './components/views/ContactView';
import ArticlesView from './components/views/ArticlesView';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Address and contact specs constants
  const companyPhone = "+62 813-1515-0670";
  const rawCompanyPhone = "6281315150670";
  const addressShort = "Pondok Bahar, Kec. Karang Tengah, Kota Tangerang";

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About Us' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Contact' },
    { id: 'articles', label: 'Artikel' }
  ];

  const handleNavigate = (pageId: string) => {
    setCurrentPage(pageId);
    setSelectedArticleId(null); // Reset article selection on standard links
    setIsMobileMenuOpen(false);
  };

  const handleSelectArticleFromTeaser = (articleId: string | null) => {
    setSelectedArticleId(articleId);
    setCurrentPage('articles'); // redirect to articles deep dive
    setIsMobileMenuOpen(false);
  };

  const renderActiveView = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomeView 
            onNavigate={handleNavigate} 
            onSelectArticle={handleSelectArticleFromTeaser} 
          />
        );
      case 'projects':
        return <ProjectsView />;
      case 'services':
        return <ServicesView />;
      case 'about':
        return <AboutView />;
      case 'faq':
        return <FAQView />;
      case 'contact':
        return <ContactView />;
      case 'articles':
        return (
          <ArticlesView 
            selectedArticleId={selectedArticleId}
            onSelectArticle={setSelectedArticleId}
            onNavigate={handleNavigate}
          />
        );
      default:
        return (
          <HomeView 
            onNavigate={handleNavigate} 
            onSelectArticle={handleSelectArticleFromTeaser} 
          />
        );
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 font-sans text-zinc-100 selection:bg-orange-600 selection:text-white">
      
      {/* Scroll to Top handler logic */}
      <ScrollToTop currentPage={currentPage + (selectedArticleId || '')} />

      {/* AESTHETIC UPPER CONTACT ACCENT RIBBON BAR (Desktop only) */}
      <div className="hidden lg:block bg-zinc-900 border-b border-zinc-800 text-zinc-400 py-2.5 px-6 shrink-0 z-50">
        <div className="mx-auto max-w-7xl flex justify-between items-center text-[11px] font-bold uppercase tracking-wider">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-orange-500" />
              {addressShort}
            </span>
            <span className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-orange-500" />
              Senin - Sabtu: 08:30 - 17:00 WIB
            </span>
          </div>
          
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-zinc-300">
              <Award className="h-3.5 w-3.5 text-orange-500" />
              KONSTRUKSI RESMI & TERJAMIN
            </span>
            <a 
              href="mailto:contact@saranabangunkreasi.com" 
              className="hover:text-white transition-colors"
            >
              contact@saranabangunkreasi.com
            </a>
          </div>
        </div>
      </div>

      {/* MAIN TOP NAVIGATION BAR HEADER */}
      <header className="sticky top-0 z-40 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-900 px-4 py-3 shrink-0">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          
          {/* Brand Logo & Name */}
          <button 
            onClick={() => handleNavigate('home')} 
            className="flex items-center gap-3 hover:opacity-90 transition-opacity text-left focus:outline-none"
          >
            <img 
              src={IMAGES.logo} 
              alt="Sarana Bangun Kreasi Logo" 
              className="h-10 w-auto object-contain rounded-md"
              referrerPolicy="no-referrer"
            />
            <div className="leading-none">
              <span className="font-display text-xs font-black tracking-normal uppercase text-white block">
                Sarana Bangun
              </span>
              <span className="font-display text-[10px] font-semibold tracking-widest text-orange-500 uppercase block mt-0.5">
                Kreasi
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1.5">
            {navLinks.map((link) => (
              <button
                key={link.id}
                id={`nav-link-${link.id}`}
                onClick={() => handleNavigate(link.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold tracking-widest uppercase transition-all focus:outline-none ${
                  currentPage === link.id
                    ? 'text-orange-500 bg-orange-600/5'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-900/50'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop Right Phone CTA Button */}
          <div className="hidden md:block">
            <a
              id="header-cta-whatsapp"
              href={`https://wa.me/${rawCompanyPhone}?text=Halo%20Sarana%20Bangun%20Kreasi,%20saya%20tertarik%20untuk%20konsultasi.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-4 py-2.5 text-[10px] font-bold tracking-widest text-white uppercase shadow-md shadow-orange-600/10 hover:bg-orange-700 transition"
            >
              <Phone className="h-3.5 w-3.5" />
              {companyPhone}
            </a>
          </div>

          {/* Mobile hamburger trigger button */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 transition-colors hover:text-white hover:bg-zinc-800"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer Panel */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden border-t border-zinc-900 bg-zinc-950 mt-3"
            >
              <div className="py-4 space-y-2 px-1">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    id={`mobile-nav-link-${link.id}`}
                    onClick={() => handleNavigate(link.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold tracking-widest uppercase transition-all ${
                      currentPage === link.id
                        ? 'text-orange-500 bg-orange-600/10 border-l-4 border-orange-500'
                        : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}

                <div className="pt-4 border-t border-zinc-900 px-4">
                  <a
                    id="mobile-header-cta"
                    href={`https://wa.me/${rawCompanyPhone}?text=Halo%20Sarana%20Bangun%20Kreasi,%20saya%20tertarik%20untuk%20konsultasi%20jasa.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl bg-orange-600 py-3 text-xs font-bold tracking-widest text-white uppercase text-center w-full"
                  >
                    <Phone className="h-4 w-4" />
                    KONSULTASI WHATSAPP
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* CORE ACTIVE PAGE RENDER (Home, Projects, etc) */}
      <main className="flex-grow">
        {renderActiveView()}
      </main>

      {/* INTERACTIVE DYNAMIC MAP SECTION (Always at the bottom of all pages) */}
      <GoogleMapSection />

      {/* CENTRALIZED FOOTER COMPONENT */}
      <footer id="main-footer" className="bg-zinc-90 w-full border-t border-zinc-900 py-16 px-4 md:px-8 shrink-0 z-10">
        <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-12 gap-12">
          
          {/* Left Block: Business Brand Description */}
          <div className="md:col-span-5 space-y-6">
            <button 
              onClick={() => handleNavigate('home')} 
              className="flex items-center gap-3 text-left focus:outline-none"
            >
              <img 
                src={IMAGES.logo} 
                alt="Sarana Bangun Kreasi Logo Footer" 
                className="h-10 w-auto object-contain rounded-md"
                referrerPolicy="no-referrer"
              />
              <div className="leading-none">
                <span className="font-display text-xs font-black tracking-normal uppercase text-white block">
                  Sarana Bangun
                </span>
                <span className="font-display text-[10px] font-semibold tracking-widest text-orange-500 uppercase block mt-0.5">
                  Kreasi
                </span>
              </div>
            </button>
            
            <p className="text-xs text-zinc-400 font-sans leading-relaxed">
              Sarana Bangun Kreasi adalah perusahaan jasa kontraktor Sipil & Arsitektur terpercaya di Tangerang. Kami mendedikasikan pengerjaan perumahan dan ruko dengan standar kekuatan tertinggi, kejujuran anggaran RAB mengikat, serta pelaporan berkala.
            </p>

            <div className="flex gap-4 text-xs font-bold text-zinc-300 uppercase">
              <div className="flex items-center gap-1">
                <ShieldCheck className="h-4.5 w-4.5 text-orange-500" />
                Dinding Antirembes
              </div>
              <div className="flex items-center gap-1">
                <Hammer className="h-4.5 w-4.5 text-orange-500" />
                Struktur Kuat SNI
              </div>
            </div>
          </div>

          {/* Center Block: Fast Navigation links */}
          <div className="md:col-span-3 space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Tautan Navigasi Cepat
            </h3>
            <ul className="space-y-2 text-xs">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNavigate(link.id)}
                    className="text-zinc-400 hover:text-orange-500 transition-colors uppercase font-semibold text-[10px] tracking-widest flex items-center gap-1 py-1"
                  >
                    <ChevronRight className="h-3 w-3 text-orange-500" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Block: Address & Contact info details */}
          <div className="md:col-span-4 space-y-5 text-xs text-zinc-400">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Kontak & Lokasi Workshop
            </h3>
            <div className="space-y-3.5 font-sans">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4.5 w-4.5 text-orange-500 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  Pondok Bahar Raya No.16 blok F, RT.001/RW.007, Pd. Bahar, Kec. Karang Tengah, Kota Tangerang, Banten 15159
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="h-4.5 w-4.5 text-orange-500 shrink-0" />
                <a 
                  href={`https://wa.me/${rawCompanyPhone}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-mono font-bold hover:text-orange-400 text-orange-500 text-xs transition-colors"
                >
                  +62 813-1515-0670
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="h-4.5 w-4.5 text-orange-500 shrink-0" />
                <a 
                  href="mailto:contact@saranabangunkreasi.com"
                  className="hover:text-white transition-colors"
                >
                  contact@saranabangunkreasi.com
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Copyright separator bar */}
        <div className="mx-auto max-w-7xl mt-12 pt-8 border-t border-zinc-900 flex flex-col sm:flex-row justify-between items-center text-[10px] text-zinc-500 uppercase font-semibold tracking-wider gap-4">
          <p>© {new Date().getFullYear()} Sarana Bangun Kreasi. All Rights Reserved.</p>
          <p>Garansi Mutu Konstruksi & Keamanan Struktural Sipil Tangerang</p>
        </div>
      </footer>

    </div>
  );
}

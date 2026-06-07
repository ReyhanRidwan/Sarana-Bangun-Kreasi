/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import OptimizedImage from './OptimizedImage';

interface ProjectCarouselProps {
  images: string[];
  projectTitle: string;
}

export default function ProjectCarousel({ images, projectTitle }: ProjectCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Function to clear and reset the 3-second auto-slide interval
  const resetTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    
    timerRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [images]);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
    resetTimer(); // resets the timer immediately
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    resetTimer(); // resets the timer immediately
  };

  if (!images || images.length === 0) return null;

  return (
    <div className="flex flex-col gap-4">
      {/* Visual Window */}
      <div className="relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {images.map((imgSrc, idx) => (
            <div key={idx} className="w-full shrink-0">
              <OptimizedImage
                src={imgSrc}
                alt={`${projectTitle} - Galeri ${idx + 1}`}
                aspectRatio="aspect-video"
                wrapperClassName="w-full h-full"
              />
            </div>
          ))}
        </div>

        {/* Floating current slide bubble counts */}
        <div className="absolute top-4 right-4 rounded-full bg-zinc-950/80 px-3 py-1 text-[11px] font-bold text-orange-500 border border-zinc-800 backdrop-blur-md">
          {currentIndex + 1} / {images.length}
        </div>
      </div>

      {/* Permanently visible control bar underneath the visual element */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between px-2">
        <p className="text-xs font-semibold text-zinc-400">
          Galeri Pekerjaan Detail Proyek
        </p>
        
        <div className="flex items-center gap-3">
          {/* Permanent Prev Button */}
          <button
            id={`carousel-prev-${projectTitle.replace(/\s+/g, '-').toLowerCase()}`}
            onClick={handlePrev}
            className="flex h-10 w-12 items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white"
            title="Slide Sebelumnya"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          {/* Dots Indicator */}
          <div className="flex gap-2">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setCurrentIndex(idx);
                  resetTimer();
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === idx ? 'w-6 bg-orange-600' : 'w-2 bg-zinc-700 hover:bg-zinc-600'
                }`}
                title={`Pindah ke slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Permanent Next Button */}
          <button
            id={`carousel-next-${projectTitle.replace(/\s+/g, '-').toLowerCase()}`}
            onClick={handleNext}
            className="flex h-10 w-12 items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white"
            title="Slide Berikutnya"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

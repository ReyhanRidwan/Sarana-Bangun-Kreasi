/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Eye } from 'lucide-react';
import { motion } from 'motion/react';

interface BeforeAfterSliderProps {
  id?: string;
  beforeSrc: string;
  afterSrc: string;
  beforeAlt?: string;
  afterAlt?: string;
  aspectRatio?: string;
}

export default function BeforeAfterSlider({
  id,
  beforeSrc,
  afterSrc,
  beforeAlt = "Sebelum Konstruksi",
  afterAlt = "Setelah Konstruksi",
  aspectRatio = "aspect-video"
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    setSliderPosition(position);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (e.buttons === 1 || isDragging) {
      handleMove(e.clientX);
    }
  };

  const handleMouseDown = () => {
    setIsDragging(true);
  };

  useEffect(() => {
    const handleMouseUp = () => {
      setIsDragging(false);
    };
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return (
    <div
      id={id}
      ref={containerRef}
      className={`relative select-none overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 shadow-2xl ${aspectRatio} w-full`}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onMouseDown={handleMouseDown}
      onTouchStart={handleMouseDown}
    >
      {/* Before Image (Background Layer) */}
      <img
        src={beforeSrc}
        alt={beforeAlt}
        className="absolute inset-0 h-full w-full object-cover pointer-events-none filter brightness-90"
        draggable="false"
      />
      <div className="absolute top-4 left-4 z-20 rounded-md bg-zinc-950/80 px-2.5 py-1 text-[10px] font-bold tracking-widest text-zinc-300 uppercase shadow-md backdrop-blur-md">
        SEBELUM (BEFORE)
      </div>

      {/* After Image (Overlaid Layer, cropped by width) */}
      <div
        className="absolute inset-0 h-full overflow-hidden pointer-events-none transition-all duration-75"
        style={{ width: `${sliderPosition}%` }}
      >
        <img
          src={afterSrc}
          alt={afterAlt}
          className="absolute inset-0 h-full w-full object-cover pointer-events-none"
          style={{ width: containerRef.current ? containerRef.current.getBoundingClientRect().width : '100vw' }}
          draggable="false"
        />
        <div className="absolute top-4 left-4 z-20 whitespace-nowrap rounded-md bg-orange-600/90 px-2.5 py-1 text-[10px] font-bold tracking-widest text-white uppercase shadow-md backdrop-blur-md">
          SESUDAH (AFTER)
        </div>
      </div>

      {/* Slider Split Divider line and Handle */}
      <div
        className="absolute bottom-0 top-0 z-30 w-1 bg-white cursor-ew-resize select-none pointer-events-none"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex h-10 w-10 cursor-ew-resize items-center justify-center rounded-full bg-orange-600 text-white shadow-xl shadow-orange-600/30 border-2 border-white select-none pointer-events-auto transition-transform hover:scale-110 active:scale-95">
          <ChevronLeftRightIcon className="h-5 w-5 animate-pulse" />
        </div>
      </div>

      {/* Helper touch tooltip overlay at bottom */}
      <div className="absolute bottom-3 right-3 z-20 rounded-md bg-zinc-950/70 px-2 py-1 text-[9px] font-medium tracking-wide text-zinc-400 backdrop-blur-md flex items-center gap-1">
        <Eye className="h-3 w-3 text-orange-500" />
        Geser slider untuk membandingkan
      </div>
    </div>
  );
}

// Simple custom inline SVG helper for slider arrows to avoid dependency issues or look perfect
function ChevronLeftRightIcon({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      fill="none" 
      viewBox="0 0 24 24" 
      strokeWidth={2.5} 
      stroke="currentColor" 
      className={className}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 15L12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" />
    </svg>
  );
}

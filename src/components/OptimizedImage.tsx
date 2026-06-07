/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';

interface OptimizedImageProps {
  id?: string;
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  aspectRatio?: string; // e.g. "aspect-video", "aspect-square", "aspect-[4/3]", "aspect-[16/9]"
}

export default function OptimizedImage({
  id,
  src,
  alt,
  className = 'w-full h-full object-cover',
  wrapperClassName = '',
  aspectRatio = 'aspect-video'
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Elegant fallback placeholder using dynamic SVG with user brand color
  const fallbackSrc = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450"><rect width="100%" height="100%" fill="%2318181b"/><text x="50%" y="50%" font-family="system-ui, sans-serif" font-size="24" fill="%23f97316" font-weight="bold" dominant-baseline="middle" text-anchor="middle">Sarana Bangun Kreasi</text><text x="50%" y="58%" font-family="system-ui, sans-serif" font-size="14" fill="%2352525b" dominant-baseline="middle" text-anchor="middle">Gambar sedang tidak tersedia</text></svg>`;

  return (
    <div
      id={id ? `optimized-wrapper-${id}` : undefined}
      className={`relative overflow-hidden bg-zinc-800 ${aspectRatio} ${wrapperClassName}`}
    >
      <img
        id={id}
        src={hasError ? fallbackSrc : src}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        onLoad={() => setIsLoaded(true)}
        className={`${className} transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
      
      {/* Soft overlay loading shimmer if not loaded and no error */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-800 via-zinc-700 to-zinc-800 animate-pulse" />
      )}
      
      {/* Decorative brand accents or loaded indicator with framer-motion */}
      {isLoaded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 pointer-events-none"
        />
      )}
    </div>
  );
}

'use client';

import React, { useState, useRef } from 'react';
// Custom hook for tracking mouse position relative to an element (typed)
function useRelativeCursor<T extends HTMLElement>() {
  const [pos, setPos] = useState<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });
  const ref = useRef<T>(null);
  const onMouseMove = (e: React.MouseEvent<T, MouseEvent>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true
    });
  };
  const onMouseLeave = () => setPos((p) => ({ ...p, active: false }));
  return [ref, pos, onMouseMove, onMouseLeave] as const;
}
import { motion } from 'framer-motion';

export default function Hero() {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const ref = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    
    // Calculate tilt based on mouse position (max 25 degrees)
    const tiltX = (mouseY / rect.height) * -25;
    const tiltY = (mouseX / rect.width) * 25;
    
    setRotateX(tiltX);
    setRotateY(tiltY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  // For headline
  const [headlineRef, headlineCursor, onHeadlineMove, onHeadlineLeave] = useRelativeCursor<HTMLHeadingElement>();
  // For subheadline
  const [subRef, subCursor, onSubMove, onSubLeave] = useRelativeCursor<HTMLHeadingElement>();
  // For subtitle
  const [descRef, descCursor, onDescMove, onDescLeave] = useRelativeCursor<HTMLParagraphElement>();

  return (
    <section 
      ref={ref}
  className="relative min-h-[80vh] sm:min-h-screen bg-black overflow-hidden flex items-center justify-center px-2 sm:px-0"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: '1000px',
      }}
    >
      {/* Static Grid Background - No Animation */}
  <div className="absolute inset-0 opacity-10">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(6, 182, 212, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(6, 182, 212, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            transform: 'perspective(500px) rotateX(60deg)',
            transformOrigin: 'center bottom'
          }}
        />
      </div>

      {/* Static 3D Cubes - No Background Animation */}
  <div className="absolute inset-0 pointer-events-none">
        {/* Top Left Cube - Static */}
        <div
          className="hidden sm:block absolute top-8 left-4 sm:top-20 sm:left-20 w-8 h-8 sm:w-16 sm:h-16 bg-gradient-to-br from-cyan-400/20 to-cyan-600/20 border border-cyan-400/30 backdrop-blur-sm"
          style={{ 
            transform: 'rotateX(45deg) rotateY(45deg)',
            boxShadow: '0 0 20px rgba(6, 182, 212, 0.2)'
          }}
        />

        {/* Top Center Cubes - Static */}
        <div
          className="hidden sm:block absolute top-10 left-1/2 transform -translate-x-1/2 w-6 h-6 sm:top-16 sm:w-12 sm:h-12 bg-gradient-to-br from-teal-400/20 to-teal-600/20 border border-teal-400/30 backdrop-blur-sm"
          style={{ 
            transform: 'rotateX(45deg) rotateY(45deg)',
            boxShadow: '0 0 15px rgba(20, 184, 166, 0.2)'
          }}
        />

        <div
          className="hidden md:block absolute top-6 left-1/2 transform translate-x-4 md:top-12 md:translate-x-8 w-5 h-5 md:w-10 md:h-10 bg-gradient-to-br from-cyan-500/20 to-cyan-700/20 border border-cyan-500/30 backdrop-blur-sm"
          style={{ 
            transform: 'rotateX(45deg) rotateY(45deg)',
            boxShadow: '0 0 12px rgba(6, 182, 212, 0.2)'
          }}
        />

        {/* Top Right Cubes - Static */}
        <div
          className="hidden md:block absolute top-16 right-8 md:top-24 md:right-32 w-7 h-7 md:w-14 md:h-14 bg-gradient-to-br from-teal-400/20 to-teal-600/20 border border-teal-400/30 backdrop-blur-sm"
          style={{ 
            transform: 'rotateX(45deg) rotateY(45deg)',
            boxShadow: '0 0 18px rgba(20, 184, 166, 0.2)'
          }}
        />

        <div
          className="hidden sm:block absolute top-2 right-4 sm:top-8 sm:right-20 w-4 h-4 sm:w-8 sm:h-8 bg-gradient-to-br from-cyan-400/20 to-cyan-600/20 border border-cyan-400/30 backdrop-blur-sm"
          style={{ 
            transform: 'rotateX(45deg) rotateY(45deg)',
            boxShadow: '0 0 10px rgba(6, 182, 212, 0.2)'
          }}
        />
      </div>

      {/* 3D Tiltable Content */}
      <motion.div 
  className="relative z-10 text-center px-2 sm:px-6 max-w-6xl mx-auto"
        animate={{
          rotateX: rotateX,
          rotateY: rotateY,
          scale: rotateX !== 0 || rotateY !== 0 ? 1.05 : 1
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 30
        }}
        style={{
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-4"
        >
          {/* First Line - Short, Professional, Glow on Hover */}
          <motion.h1
            ref={headlineRef}
            onMouseMove={onHeadlineMove}
            onMouseLeave={onHeadlineLeave}
            className="text-2xl xs:text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-tight cursor-default max-w-4xl mx-auto relative"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ transform: 'translateZ(50px)' }}
          >
            <span className="text-white block relative">
              Digital Growth. Creative Impact.
              {headlineCursor.active && (
                <span
                  className="pointer-events-none absolute"
                  style={{
                    left: headlineCursor.x - 30,
                    top: headlineCursor.y - 30,
                    width: 60,
                    height: 60,
                    borderRadius: '50%',
                      background: 'radial-gradient(circle, rgba(34,211,238,0.13) 0%, rgba(34,211,238,0.05) 60%, transparent 100%)',
                    filter: 'blur(2px)',
                    zIndex: 1,
                    pointerEvents: 'none',
                  }}
                />
              )}
            </span>
          </motion.h1>

          {/* Second Line with Gradient - Short, Professional, Glow on Hover */}
          <motion.h1
            ref={subRef}
            onMouseMove={onSubMove}
            onMouseLeave={onSubLeave}
            className="text-lg xs:text-xl sm:text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight cursor-default max-w-2xl mx-auto mt-2 sm:mt-4 relative"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{ transform: 'translateZ(80px)' }}
          >
            <span className="bg-gradient-to-r from-cyan-400 via-cyan-500 to-teal-400 bg-clip-text text-transparent block relative">
              Marketing | Design | WordPress
              {subCursor.active && (
                <span
                  className="pointer-events-none absolute"
                  style={{
                    left: subCursor.x - 24,
                    top: subCursor.y - 24,
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                      background: 'radial-gradient(circle, rgba(34,211,238,0.09) 0%, rgba(34,211,238,0.03) 60%, transparent 100%)',
                    filter: 'blur(2px)',
                    zIndex: 1,
                    pointerEvents: 'none',
                  }}
                />
              )}
            </span>
          </motion.h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          ref={descRef}
          onMouseMove={onDescMove}
          onMouseLeave={onDescLeave}
          className="text-white/80 text-sm xs:text-base sm:text-lg md:text-2xl font-medium tracking-wide mt-4 sm:mt-8 lg:mt-12 cursor-default max-w-2xl mx-auto relative"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          style={{ transform: 'translateZ(30px)' }}
        >
          <span className="relative">
            Meta & Google Ads • Product Design • WordPress Theme Expert
            {descCursor.active && (
              <span
                className="pointer-events-none absolute"
                style={{
                  left: descCursor.x - 18,
                  top: descCursor.y - 18,
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(34,211,238,0.07) 0%, rgba(34,211,238,0.02) 60%, transparent 100%)',
                  filter: 'blur(2px)',
                  zIndex: 1,
                  pointerEvents: 'none',
                }}
              />
            )}
          </span>
        </motion.p>

        {/* Enhanced CTA Button with 3D effect */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-6 sm:mt-10 lg:mt-16"
          style={{ transform: 'translateZ(60px)' }}
        >
          <motion.a
            href="#contact"
            className="group relative inline-block px-8 py-4 bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-semibold rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/25 cursor-pointer"
            whileHover={{ 
              scale: 1.05,
              rotateY: 5,
              rotateX: -5,
            }}
            whileTap={{ scale: 0.95 }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 25
            }}
          >
            <span className="relative z-10">Scale Your Business</span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-teal-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Animated Scroll Down Arrow */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
  className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="flex flex-col items-center cursor-pointer"
        >
          <span className="text-white/60 text-sm font-medium mb-2 tracking-wide">SCROLL</span>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="text-white/60 animate-bounce"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </motion.div>

      {/* Bottom Gradient Fade */}
  <div className="absolute bottom-0 left-0 right-0 h-16 sm:h-32 bg-gradient-to-t from-black to-transparent"></div>
    </section>
  );
}

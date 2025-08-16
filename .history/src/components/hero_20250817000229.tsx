'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-black overflow-hidden flex items-center justify-center">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent"></div>
        <div 
          className="w-full h-full" 
          style={{
            backgroundImage: `
              linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            transform: 'perspective(500px) rotateX(60deg)',
            transformOrigin: 'center bottom'
          }}
        />
      </div>

      {/* Floating 3D Cubes */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top Left Cube */}
        <motion.div
          initial={{ opacity: 0, scale: 0, rotateX: 0, rotateY: 0 }}
          animate={{ 
            opacity: 1, 
            scale: 1, 
            rotateX: [0, 360], 
            rotateY: [0, 360],
            y: [0, -20, 0]
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity, 
            ease: "linear",
            delay: 0.5
          }}
          className="absolute top-20 left-20 w-16 h-16 bg-gradient-to-br from-cyan-400/30 to-cyan-600/30 border border-cyan-400/50 backdrop-blur-sm"
          style={{ 
            transform: 'rotateX(45deg) rotateY(45deg)',
            boxShadow: '0 0 30px rgba(6, 182, 212, 0.3)'
          }}
        />

        {/* Top Center Cubes */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            rotateX: [0, 360], 
            rotateY: [0, -360],
            y: [0, -15, 0]
          }}
          transition={{ 
            duration: 10, 
            repeat: Infinity, 
            ease: "linear",
            delay: 1
          }}
          className="absolute top-16 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-teal-400/30 to-teal-600/30 border border-teal-400/50 backdrop-blur-sm"
          style={{ 
            transform: 'rotateX(45deg) rotateY(45deg)',
            boxShadow: '0 0 25px rgba(20, 184, 166, 0.3)'
          }}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            rotateX: [0, -360], 
            rotateY: [0, 360],
            y: [0, -25, 0]
          }}
          transition={{ 
            duration: 12, 
            repeat: Infinity, 
            ease: "linear",
            delay: 1.5
          }}
          className="absolute top-12 left-1/2 transform translate-x-8 w-10 h-10 bg-gradient-to-br from-cyan-500/30 to-cyan-700/30 border border-cyan-500/50 backdrop-blur-sm"
          style={{ 
            transform: 'rotateX(45deg) rotateY(45deg)',
            boxShadow: '0 0 20px rgba(6, 182, 212, 0.3)'
          }}
        />

        {/* Top Right Cubes */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            rotateX: [0, 360], 
            rotateY: [0, 360],
            y: [0, -30, 0]
          }}
          transition={{ 
            duration: 9, 
            repeat: Infinity, 
            ease: "linear",
            delay: 2
          }}
          className="absolute top-24 right-32 w-14 h-14 bg-gradient-to-br from-teal-400/30 to-teal-600/30 border border-teal-400/50 backdrop-blur-sm"
          style={{ 
            transform: 'rotateX(45deg) rotateY(45deg)',
            boxShadow: '0 0 28px rgba(20, 184, 166, 0.3)'
          }}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            rotateX: [0, -360], 
            rotateY: [0, -360],
            y: [0, -18, 0]
          }}
          transition={{ 
            duration: 11, 
            repeat: Infinity, 
            ease: "linear",
            delay: 2.5
          }}
          className="absolute top-8 right-20 w-8 h-8 bg-gradient-to-br from-cyan-400/30 to-cyan-600/30 border border-cyan-400/50 backdrop-blur-sm"
          style={{ 
            transform: 'rotateX(45deg) rotateY(45deg)',
            boxShadow: '0 0 18px rgba(6, 182, 212, 0.3)'
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-4"
        >
          {/* First Line */}
          <motion.h1 
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight leading-none"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-white block">I DESIGN DIGITAL</span>
          </motion.h1>

          {/* Second Line with Gradient */}
          <motion.h1 
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight leading-none"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span className="bg-gradient-to-r from-cyan-400 via-cyan-500 to-teal-400 bg-clip-text text-transparent block relative">
              PRODUCTS
              {/* Glow Effect */}
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-cyan-500 to-teal-400 bg-clip-text text-transparent blur-sm opacity-50">
                PRODUCTS
              </span>
            </span>
          </motion.h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p 
          className="text-white/80 text-lg sm:text-xl md:text-2xl font-medium tracking-wider mt-8 lg:mt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          SPECIALISING IN CX, UX & GAMIFICATION.
        </motion.p>

        {/* Optional CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12 lg:mt-16"
        >
          <button className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-semibold rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/25 hover:scale-105">
            <span className="relative z-10">View My Work</span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-teal-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </motion.div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
    </section>
  );
}

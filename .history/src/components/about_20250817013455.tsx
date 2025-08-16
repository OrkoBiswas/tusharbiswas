'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import tushabiswas from '../app/tushabiswas.jpeg';
import { motion, useInView, easeOut } from 'framer-motion';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: easeOut
      }
    }
  };

  return (
    <section 
      ref={ref}
  className="relative min-h-screen bg-black py-10 sm:py-16 md:py-20 overflow-hidden"
    >
      {/* Dynamic Background Pattern */}
      <div className="absolute inset-0">
        {/* Diagonal Lines Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: `
                repeating-linear-gradient(
                  45deg,
                  transparent,
                  transparent 50px,
                  rgba(6, 182, 212, 0.1) 50px,
                  rgba(6, 182, 212, 0.1) 52px
                ),
                repeating-linear-gradient(
                  -45deg,
                  transparent,
                  transparent 50px,
                  rgba(20, 184, 166, 0.05) 50px,
                  rgba(20, 184, 166, 0.05) 52px
                )
              `
            }}
          />
        </div>
        
        {/* Floating Geometric Shapes */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-cyan-400/10 to-teal-400/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-32 right-16 w-24 h-24 bg-gradient-to-br from-teal-400/10 to-blue-400/10 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-gradient-to-br from-cyan-500/5 to-teal-500/5 rotate-45 blur-lg"></div>
      </div>

  <div className="max-w-8xl mx-auto px-3 sm:px-6 lg:px-12">
        {/* Bold Asymmetric Layout */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 md:gap-8 lg:gap-12 items-stretch"
        >
          {/* Left Side - Massive Image with Creative Frame */}
          <motion.div 
            variants={itemVariants}
            className="lg:col-span-5 relative mb-10 md:mb-0"
          >
            {/* Creative Image Container */}
            <div className="relative h-[320px] sm:h-[420px] md:h-[500px] lg:h-[600px] xl:h-[700px]">
              {/* Bold Geometric Frame */}
              <div className="absolute -inset-6 bg-gradient-to-br from-cyan-500/20 via-transparent to-teal-500/20 rounded-[3rem] rotate-2"></div>
              <div className="absolute -inset-4 bg-gradient-to-tl from-teal-500/15 via-transparent to-cyan-500/15 rounded-[2.5rem] -rotate-1"></div>
              
              {/* Main Image */}
              <div className="relative h-full bg-gradient-to-br from-gray-800 to-gray-900 rounded-[2rem] overflow-hidden border-2 border-gray-600/30">
                <Image
                  src={tushabiswas}
                  alt="Tushar Biswas - Digital Marketing Expert"
                  fill
                  className="object-cover object-center"
                  priority
                  quality={95}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                />
                
                {/* Gradient Overlays for Drama */}
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 via-transparent to-teal-500/20 mix-blend-overlay"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60"></div>
                
                {/* Bold Stats Overlay */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-black/80 backdrop-blur-xl rounded-2xl p-3 sm:p-4 md:p-6 border border-white/20">
                    <div className="flex items-center justify-between mb-2 sm:mb-4">
                      <div>
                        <h3 className="text-lg sm:text-xl md:text-2xl font-black text-white">TUSHAR</h3>
                        <h3 className="text-lg sm:text-xl md:text-2xl font-black bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent -mt-1">BISWAS</h3>
                      </div>
                      <div className="text-right">
                        <div className="text-xl sm:text-2xl md:text-3xl font-black text-white">8+</div>
                        <div className="text-xs sm:text-sm text-cyan-400 font-semibold">YEARS</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs sm:text-sm text-white/80">
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="font-semibold">AVAILABLE FOR NEW PROJECTS</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Achievement Cards */}
              <div className="absolute -top-6 -right-8 bg-gradient-to-br from-cyan-500 to-cyan-600 text-white rounded-2xl p-6 shadow-2xl border border-cyan-400/30 rotate-3">
                <div className="text-3xl font-black">347%</div>
                <div className="text-sm font-semibold opacity-90">ROI BOOST</div>
              </div>
              
              <div className="absolute top-1/3 -left-8 bg-gradient-to-br from-teal-500 to-teal-600 text-white rounded-2xl p-6 shadow-2xl border border-teal-400/30 -rotate-3">
                <div className="text-3xl font-black">$2M+</div>
                <div className="text-sm font-semibold opacity-90">REVENUE</div>
              </div>

              <div className="absolute -bottom-8 right-1/4 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl p-6 shadow-2xl border border-blue-400/30 rotate-2">
                <div className="text-3xl font-black">150+</div>
                <div className="text-sm font-semibold opacity-90">CAMPAIGNS</div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Bold Content */}
          <motion.div 
            variants={containerVariants}
            className="lg:col-span-7 flex flex-col justify-center space-y-6 sm:space-y-8 md:space-y-10"
          >
            {/* Massive Typography */}
            <motion.div variants={itemVariants}>
              <div className="space-y-4">
                <h2 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-black tracking-tighter leading-none">
                  <span className="text-white/20 block -mb-2 sm:-mb-4 text-xl sm:text-3xl md:text-5xl lg:text-7xl">DIGITAL</span>
                  <span className="bg-gradient-to-r from-cyan-400 via-cyan-500 to-teal-400 bg-clip-text text-transparent block text-2xl sm:text-4xl md:text-7xl lg:text-8xl xl:text-9xl">GROWTH</span>
                  <span className="text-white/60 text-lg sm:text-2xl md:text-4xl lg:text-6xl font-normal block mt-1 sm:mt-2">ARCHITECT</span>
                </h2>
              </div>
            </motion.div>

            {/* Impactful Description */}
            <motion.div variants={itemVariants} className="space-y-6">
              <p className="text-base sm:text-lg md:text-2xl lg:text-3xl font-bold text-white leading-tight">
                I don&apos;t just run campaigns—
                <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent"> I engineer revenue machines.</span>
              </p>
              
              <p className="text-sm sm:text-base md:text-lg text-white/70 leading-relaxed max-w-2xl">
                Every click, conversion, and customer journey is strategically designed to maximize your ROI. 
                With <span className="text-cyan-400 font-bold">8+ years</span> of turning marketing budgets into profit engines, 
                I&apos;ve mastered the art of <span className="text-teal-400 font-bold">performance-driven digital growth.</span>
              </p>
            </motion.div>

            {/* Bold Skills Grid */}
            <motion.div variants={itemVariants}>
              <h4 className="text-lg sm:text-xl md:text-2xl font-black text-white mb-3 sm:mb-6 tracking-wide">WEAPON OF CHOICE</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-4">
                {[
                  { skill: 'PPC MASTERY', icon: '🎯' },
                  { skill: 'SEO DOMINANCE', icon: '🚀' },
                  { skill: 'CONVERSION ALCHEMY', icon: '⚡' },
                  { skill: 'DATA WIZARDRY', icon: '📊' },
                  { skill: 'AUTOMATION GENIUS', icon: '🤖' },
                  { skill: 'GROWTH HACKING', icon: '💎' }
                ].map((item) => (
                  <div key={item.skill} className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-2 sm:p-4 hover:border-cyan-400/50 transition-all duration-300">
                    <div className="text-lg sm:text-2xl mb-1 sm:mb-2">{item.icon}</div>
                    <div className="text-xs sm:text-sm font-black text-white tracking-wide">{item.skill}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Call to Action */}
            <motion.div variants={itemVariants} className="pt-4 sm:pt-6 md:pt-8">
              <motion.button
                whileHover={{ scale: 1.05, rotateX: 5 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-12 py-6 bg-gradient-to-r from-cyan-500 via-teal-500 to-blue-500 text-white font-black rounded-2xl transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/25 text-lg tracking-wide overflow-hidden"
              >
                <span className="relative z-10">LET&apos;S BUILD SOMETHING EPIC</span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-teal-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

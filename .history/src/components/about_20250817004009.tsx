'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import tushabiswas from '../app/tushabiswas.jpeg';
import { motion, useInView, easeOut } from 'framer-motion';

export default function About() {
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2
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
        ease: easeOut // use the imported easing function
      }
    }
  };

  return (
    <section 
      ref={ref}
      className="relative min-h-screen bg-black py-20 overflow-hidden flex items-center"
    >
      {/* Background Grid - Same as Hero */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="w-full h-full" 
          style={{
            backgroundImage: `
              linear-gradient(rgba(6, 182, 212, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(6, 182, 212, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, 0]
          }}
          transition={{ 
            duration: 6, 
            repeat: Infinity, 
            ease: "easeInOut"
          }}
          className="absolute top-32 left-16 w-12 h-12 bg-gradient-to-br from-cyan-400/20 to-cyan-600/20 border border-cyan-400/30 backdrop-blur-sm rounded-lg"
        />
        
        <motion.div
          animate={{ 
            y: [0, -15, 0],
            rotate: [0, -3, 0]
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute bottom-40 right-20 w-16 h-16 bg-gradient-to-br from-teal-400/20 to-teal-600/20 border border-teal-400/30 backdrop-blur-sm rounded-full"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Side - Animated Avatar/Image */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative"
        >
          {/* Main Avatar Container */}
          <motion.div
            variants={itemVariants}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            className="relative group cursor-pointer"
          >
            {/* Floating Animation Container */}
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                rotateY: isHovered ? 12 : 0,
                scale: isHovered ? 1.05 : 1
              }}
              transition={{ 
                y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                rotateY: { duration: 0.6, ease: "easeOut" },
                scale: { duration: 0.6, ease: "easeOut" }
              }}
              className="relative w-80 h-80 lg:w-96 lg:h-96 mx-auto"
            >
              {/* Glow Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-teal-500/20 to-blue-500/20 rounded-3xl blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-700" />
              
              {/* Avatar Background */}
              <div className="relative w-full h-full bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 rounded-3xl overflow-hidden border border-gray-600/50 backdrop-blur-sm">
                {/* Animated Overlay */}
                <motion.div
                  animate={{
                    background: isHovered 
                      ? "linear-gradient(135deg, rgba(6, 182, 212, 0.1), rgba(20, 184, 166, 0.1))"
                      : "linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.02))"
                  }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0"
                />
                
                {/* Avatar Placeholder - Replace with your actual image */}
                <div className="absolute inset-0 flex items-center justify-center">
                  {/* Digital Marketer Icon/Avatar - You can replace this with an actual image */}
                  <motion.div
                    animate={{
                      scale: isHovered ? 1.1 : 1,
                      rotate: [0, 2, -2, 0]
                    }}
                    transition={{
                      scale: { duration: 0.6 },
                      rotate: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                    }}
                    className="w-48 h-48 bg-gradient-to-br from-cyan-400 to-teal-500 rounded-full flex items-center justify-center text-6xl font-bold text-white shadow-2xl"
                  >
                      <Image
                        src={tushabiswas}
                        alt="Tushar Biswas"
                        width={256}
                        height={256}
                        className="w-56 h-56 md:w-64 md:h-64 rounded-2xl shadow-2xl border-4 border-white/10 object-cover object-center mx-auto"
                        style={{ filter: isHovered ? 'brightness(1.1) saturate(1.2)' : 'none', transition: 'filter 0.3s' }}
                        priority
                      />
                  </motion.div>
                </div>

                {/* Floating Stats */}
                <motion.div
                  animate={{
                    y: [0, -8, 0],
                    opacity: isHovered ? 1 : 0.7
                  }}
                  transition={{
                    y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                    opacity: { duration: 0.6 }
                  }}
                  className="absolute top-8 right-8 bg-black/50 backdrop-blur-sm rounded-lg px-3 py-2 border border-cyan-400/30"
                >
                  <div className="text-cyan-400 text-sm font-semibold">ROI</div>
                  <div className="text-white text-lg font-bold">+347%</div>
                </motion.div>

                <motion.div
                  animate={{
                    y: [0, -6, 0],
                </motion.div>
              </div>

              {/* Orbital Elements */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        {/* Static Avatar/Image */}
                        <div className="relative flex items-center justify-center">
                          <Image
                            src={tushabiswas}
                            alt="Tushar Biswas"
                            width={256}
                            height={256}
                            className="w-56 h-56 md:w-64 md:h-64 rounded-2xl shadow-2xl border-4 border-white/10 object-cover object-center mx-auto"
                            priority
                          />
                        </div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 pointer-events-none"
              >
                <div className="absolute top-1/4 right-0 w-4 h-4 bg-cyan-400 rounded-full shadow-lg opacity-60" />
                <div className="absolute bottom-1/4 left-0 w-3 h-3 bg-teal-400 rounded-full shadow-lg opacity-60" />
              </motion.div>
            </motion.div>

            {/* Skills Tags */}
            <motion.div
              variants={itemVariants}
              className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 flex gap-3"
            >
              {['PPC', 'SEO', 'Analytics'].map((skill, index) => (
                <motion.span
                  key={skill}
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.3
                  }}
                  className="bg-gradient-to-r from-cyan-500 to-teal-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg"
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Right Side - Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-8"
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h2 className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-none">
              <span className="text-white block">ABOUT</span>
              <span className="bg-gradient-to-r from-cyan-400 via-cyan-500 to-teal-400 bg-clip-text text-transparent block">
                EXPERT
              </span>
            </h2>
          </motion.div>

          {/* Description */}
          <motion.div variants={itemVariants} className="space-y-6">
            <p className="text-white/80 text-lg sm:text-xl leading-relaxed">
              I&apos;m a results-driven <span className="text-cyan-400 font-semibold">Digital Marketing Strategist</span> with 
              8+ years of experience scaling businesses through data-driven campaigns and conversion optimization.
            </p>
            
            <p className="text-white/70 text-base sm:text-lg leading-relaxed">
              From launching successful PPC campaigns that generated <span className="text-teal-400 font-semibold">$2M+ in revenue</span> to 
              optimizing conversion funnels that increased ROI by <span className="text-cyan-400 font-semibold">347%</span>, I specialize in 
              turning marketing investments into measurable business growth.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div variants={itemVariants} className="grid grid-cols-3 gap-6 py-8">
            {[
              { number: "150+", label: "Campaigns Launched" },
              { number: "347%", label: "Average ROI Increase" },
              { number: "$2M+", label: "Revenue Generated" }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="text-center p-4 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10 hover:border-cyan-400/30 transition-all duration-300"
              >
                <div className="text-2xl sm:text-3xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-white/60 text-sm font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div variants={itemVariants}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-semibold rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/25"
            >
              <span className="relative z-10">Let&#39;s Work Together</span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-teal-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

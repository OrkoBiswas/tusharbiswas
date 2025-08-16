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
        ease: easeOut
      }
    }
  };

  return (
    <section 
      ref={ref}
      className="relative min-h-[60vh] bg-black py-8 overflow-hidden"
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

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Title - Centered */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-8"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black tracking-tight leading-none mb-2"
          >
            <span className="text-white block">MEET THE</span>
            <span className="bg-gradient-to-r from-cyan-400 via-cyan-500 to-teal-400 bg-clip-text text-transparent block">
              EXPERT
            </span>
          </motion.h2>
          
          <motion.p 
            variants={itemVariants}
            className="text-white/60 text-base sm:text-lg max-w-xl mx-auto"
          >
            Digital Marketing Strategist with 8+ years of proven results
          </motion.p>
        </motion.div>

  <div className="grid lg:grid-cols-5 gap-6 lg:gap-8 items-center">
          {/* Left Side - Large Fixed Image */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="lg:col-span-2"
          >
            <motion.div variants={itemVariants} className="relative">
              {/* Main Image Container - Big & Modern */}
              <div className="relative group">
                {/* Background Glow */}
                <div className="absolute -inset-4 bg-gradient-to-br from-cyan-500/20 via-teal-500/20 to-blue-500/20 rounded-3xl blur-2xl opacity-60" />
                
                {/* Image Container */}
                <div className="relative bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 rounded-3xl p-1 border border-gray-600/50">
                  <div className="relative bg-black rounded-2xl overflow-hidden">
                    <Image
                      src={tushabiswas}
                      alt="Tushar Biswas - Digital Marketing Expert"
                      width={350}
                      height={420}
                      className="w-full h-[320px] lg:h-[420px] object-cover object-center"
                      priority
                      quality={95}
                    />
                    
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    
                    {/* Bottom Info Card */}
                    <div className="absolute bottom-3 left-3 right-3 bg-black/80 backdrop-blur-md rounded-2xl border border-white/10 p-3">
                      <h3 className="text-white text-xl font-bold mb-1">Tushar Biswas</h3>
                      <p className="text-cyan-400 text-sm font-semibold mb-2">Digital Marketing Strategist</p>
                      <div className="flex items-center gap-4 text-xs text-white/60">
                        <span className="flex items-center gap-1">
                          <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                          Available for Projects
                        </span>
                        <span>📍 Based in India</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Stats Cards */}
                <div className="absolute -top-6 -right-6 bg-gradient-to-br from-cyan-500 to-teal-500 text-white rounded-2xl p-4 shadow-2xl border border-white/20">
                  <div className="text-2xl font-bold">347%</div>
                  <div className="text-sm opacity-90">Avg ROI</div>
                </div>
                
                <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-teal-500 to-blue-500 text-white rounded-2xl p-4 shadow-2xl border border-white/20">
                  <div className="text-2xl font-bold">$2M+</div>
                  <div className="text-sm opacity-90">Revenue</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="lg:col-span-3 space-y-8"
          >
            {/* Description */}
            <motion.div variants={itemVariants} className="space-y-3">
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-tight">
                Turning Marketing Investments Into 
                <span className="text-transparent bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text"> Measurable Growth</span>
              </h3>
              
              <p className="text-white/80 text-base leading-relaxed">
                I&apos;m a results-driven Digital Marketing Strategist with 8+ years of experience scaling businesses through data-driven campaigns and conversion optimization. My expertise lies in transforming marketing budgets into sustainable revenue streams.
              </p>
              
              <p className="text-white/70 text-sm leading-relaxed">
                From launching successful PPC campaigns that generated <span className="text-teal-400 font-semibold">$2M+ in revenue</span> to optimizing conversion funnels that increased ROI by <span className="text-cyan-400 font-semibold">347%</span>, I specialize in delivering measurable results that drive business growth.
              </p>
            </motion.div>

            {/* Expertise Areas */}
            <motion.div variants={itemVariants} className="space-y-2">
              <h4 className="text-lg font-semibold text-white mb-2">Core Expertise</h4>
              <div className="grid grid-cols-2 gap-2">
                {[
                  'Performance Marketing',
                  'Conversion Optimization', 
                  'PPC Campaign Management',
                  'SEO & Content Strategy',
                  'Analytics & Data Science',
                  'Marketing Automation'
                ].map((skill) => (
                  <div key={skill} className="flex items-center gap-3 text-white/80">
                    <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full"></div>
                    <span className="text-xs font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Stats Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-3 gap-3">
              {[
                { number: "150+", label: "Campaigns" },
                { number: "347%", label: "Avg ROI" },
                { number: "8+", label: "Years Exp" }
              ].map((stat) => (
                <div key={stat.label} className="text-center p-2 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
                  <div className="text-lg sm:text-xl font-bold text-white mb-1">{stat.number}</div>
                  <div className="text-white/60 text-xs font-medium">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div variants={itemVariants} className="pt-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group relative px-5 py-2 bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-semibold rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/25 text-sm"
              >
                <span className="relative z-10">Let&#39;s Discuss Your Project</span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-teal-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

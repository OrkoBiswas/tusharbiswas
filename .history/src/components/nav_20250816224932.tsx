'use client';

import React, { useState } from 'react';
import { HiMenuAlt2, RxCross2 } from './NavIcons';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: 'Home', href: '/' },
    { label: 'Works', href: '/works' },
    { label: 'Pages', href: '/pages' },
    { label: 'Insights', href: '/insights' },
    { label: 'Contact', href: '/contact' },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-sm border-b border-white/5">
        {/* Perfect navbar container with optimal alignment */}
        <div className="flex items-center justify-between mx-auto w-[96vw] max-w-[1650px] h-20 px-6">
          {/* Perfectly aligned logo section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex items-center flex-shrink-0"
          >
            <Link href="/" className="group block">
              <motion.div
                className="relative"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                {/* Perfect background accent with proper blur */}
                <div className="absolute -inset-3 bg-gradient-to-r from-white/8 via-gray-200/12 to-white/8 rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                
                {/* Perfectly structured logo */}
                <div className="relative flex flex-col">
                  {/* Main logo line with perfect alignment */}
                  <div className="flex items-center gap-3">
                    <span className="font-black bg-gradient-to-r from-white via-gray-100 to-gray-200 bg-clip-text text-transparent tracking-tight text-[36px] leading-none">
                      TUSHAR
                    </span>
                    {/* Perfect decorative dot */}
                    <div className="w-2.5 h-2.5 bg-gradient-to-br from-white via-gray-200 to-gray-300 rounded-full shadow-sm"></div>
                  </div>
                  
                  {/* Subtitle with perfect spacing */}
                  <div className="flex items-center gap-3 -mt-1">
                    <div className="w-10 h-px bg-gradient-to-r from-white/80 via-gray-300/60 to-transparent"></div>
                    <span className="font-semibold tracking-[0.2em] text-[20px] text-gray-300 leading-none">
                      BISWAS
                    </span>
                  </div>
                  
                  {/* Perfect tagline */}
                  <div className="font-light tracking-[0.25em] mt-1.5 opacity-90 text-[11px] text-gray-400 leading-none">
                    CREATIVE DEVELOPER
                  </div>
                </div>
                
                {/* Perfect hover underline */}
                <motion.div
                  className="absolute -bottom-0.5 left-0 h-0.5 bg-gradient-to-r from-white via-gray-200 to-transparent rounded-full"
                  initial={{ width: 0, opacity: 0 }}
                  whileHover={{ width: "100%", opacity: 1 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                />
              </motion.div>
            </Link>
          </motion.div>

          {/* Perfect right section with optimal spacing */}
          <div className="flex items-center gap-7">
            {/* Perfectly styled Say Hello button */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            >
              <Link
                href="#contact"
                className="group relative flex items-center justify-center gap-3 bg-transparent border-2 border-white text-white rounded-full transition-all duration-400 overflow-hidden px-7 py-3.5 h-[52px] shadow-lg hover:shadow-xl backdrop-blur-sm"
              >
                <span className="relative z-10 font-semibold text-sm tracking-wide leading-none">
                  Say Hello
                </span>
                <motion.div
                  className="relative z-10 flex items-center justify-center"
                  whileHover={{ rotate: 45, scale: 1.1 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </motion.div>
                
                {/* Perfect hover background */}
                <motion.div
                  className="absolute inset-0 bg-white rounded-full"
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />
              </Link>
            </motion.div>

            {/* Perfect hamburger/cross button with seamless transitions */}
            <div className="relative">
              <motion.button
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                onClick={toggleMenu}
                className="group relative bg-white rounded-full flex items-center justify-center hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl backdrop-blur-sm border border-gray-100 w-[52px] h-[52px]"
                aria-label={isOpen ? "Close menu" : "Open menu"}
              >
                <motion.div 
                  className="relative flex items-center justify-center"
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  <AnimatePresence mode="wait">
                    {isOpen ? (
                      <motion.div
                        key="cross"
                        initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
                        animate={{ opacity: 1, rotate: 0, scale: 1 }}
                        exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      >
                        <RxCross2 size={26} className="text-gray-800" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="menu"
                        initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
                        animate={{ opacity: 1, rotate: 0, scale: 1 }}
                        exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      >
                        <HiMenuAlt2 size={26} className="text-gray-800" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </motion.button>
            </div>
          </div>
        </div>
      </nav>

      {/* Perfect full screen menu overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Perfect background overlay with gradient */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="fixed inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900 z-40"
              onClick={toggleMenu}
            />



            {/* Menu overlay centered using flexbox for perfect vertical and horizontal alignment */}
            <div className="fixed inset-0 z-40 flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
                className="overflow-hidden bg-white rounded-3xl shadow-2xl mx-auto max-w-[1600px] border border-gray-100 w-[94vw]"
                style={{
                  maxHeight: 'calc(100vh - 3rem)'
                }}
              >
                <div className="h-full flex">
                  {/* Perfect left section with optimal spacing */}
                  <div className="flex-1 flex flex-col justify-between p-12">
                    {/* Perfect tagline section */}
                    <motion.div
                      initial={{ opacity: 0, y: -30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                      className="flex items-center gap-4 mb-16"
                    >
                      <div className="w-11 h-11 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                        <span className="text-white text-lg">🦄</span>
                      </div>
                      <div className="text-gray-600 text-base leading-relaxed">
                        <div className="font-semibold text-gray-800">Innovative design</div>
                        <div className="text-sm opacity-80">and cutting-edge development</div>
                      </div>
                    </motion.div>

                    {/* Perfect menu items with optimal spacing */}
                    <div className="flex-1 flex flex-col justify-center space-y-2">
                      {menuItems.map((item, index) => (
                        <motion.div
                          {isOpen && (
                            <>
                              {/* Perfect background overlay with gradient */}
                              <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.6, ease: "easeOut" }}
                                className="fixed inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900 z-40"
                                onClick={toggleMenu}
                              />
                              {/* Menu overlay centered using flexbox for perfect vertical and horizontal alignment */}
                              <div className="fixed inset-0 z-40 flex items-center justify-center">
                                <motion.div
                                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                  animate={{ opacity: 1, scale: 1, y: 0 }}
                                  exit={{ opacity: 0, scale: 0.95, y: 20 }}
                                  transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
                                  className="overflow-hidden bg-white rounded-3xl shadow-2xl mx-auto max-w-[1600px] border border-gray-100 w-[94vw]"
                                  style={{
                                    maxHeight: 'calc(100vh - 3rem)'
                                  }}
                                >
                                  <div className="h-full flex">
                                    {/* Perfect left section with optimal spacing */}
                                    <div className="flex-1 flex flex-col justify-between p-12">
                                      {/* Perfect tagline section */}
                                      <motion.div
                                        initial={{ opacity: 0, y: -30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                                        className="flex items-center gap-4 mb-16"
                                      >
                                        <div className="w-11 h-11 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                                          <span className="text-white text-lg">🦄</span>
                                        </div>
                                        <div className="text-gray-600 text-base leading-relaxed">
                                          <div className="font-semibold text-gray-800">Innovative design</div>
                                          <div className="text-sm opacity-80">and cutting-edge development</div>
                                        </div>
                                      </motion.div>

                                      {/* Perfect menu items with optimal spacing */}
                                      <div className="flex-1 flex flex-col justify-center space-y-2">
                                        {menuItems.map((item, index) => (
                                          <motion.div
                                            key={item.label}
                                            initial={{ opacity: 0, x: -60 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -60 }}
                                            transition={{
                                              duration: 0.6,
                                              delay: index * 0.1 + 0.4,
                                              ease: "easeOut"
                                            }}
                                            className="group"
                                          >
                                            <Link
                                              href={item.href}
                                              className="text-3xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors duration-300"
                                              onClick={() => setIsOpen(false)}
                                            >
                                              {item.label}
                                            </Link>
                                          </motion.div>
                                        ))}
                                      </div>
                                    </div>
                                    {/* Perfect right section with profile */}
                                    <motion.div
                                      initial={{ opacity: 0, x: 60 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      exit={{ opacity: 0, x: 60 }}
                                      transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
                                      className="w-96 flex flex-col justify-center border-l border-gray-100 p-12"
                                    >
                                      <div className="mb-8">
                                        <motion.div
                                          initial={{ scale: 0.8, opacity: 0 }}
                                          animate={{ scale: 1, opacity: 1 }}
                                          transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
                                          className="text-right mb-6"
                                        >
                                          <span className="text-3xl">👋</span>
                                          <span className="text-black text-xl ml-3 font-semibold">Nice to see you!</span>
                                        </motion.div>
                                        <motion.p
                                          initial={{ opacity: 0, y: 30 }}
                                          animate={{ opacity: 1, y: 0 }}
                                          transition={{ duration: 0.6, delay: 1, ease: "easeOut" }}
                                          className="text-gray-600 text-right leading-relaxed font-medium"
                                        >
                                          I&#39;m Tushar Biswas, digital designer and<br />developer based in India
                                        </motion.p>
                                      </div>
                                      {/* Perfect profile image with enhanced animation */}
                                      <motion.div
                                        initial={{ scale: 0.8, opacity: 0, rotate: -15 }}
                                        animate={{ scale: 1, opacity: 1, rotate: 0 }}
                                        transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
                                        className="relative"
                                      >
                                        <div className="w-full h-64 bg-gradient-to-br from-gray-50 via-gray-100 to-gray-150 rounded-3xl overflow-hidden relative shadow-2xl border border-gray-200">
                                          <div className="absolute inset-0 flex items-center justify-center">
                                            <motion.div
                                              animate={{ 
                                                rotateY: 360,
                                                rotateX: [0, 15, 0],
                                                scale: [1, 1.03, 1]
                                              }}
                                              transition={{ 
                                                rotateY: { duration: 30, repeat: Infinity, ease: "linear" },
                                                rotateX: { duration: 12, repeat: Infinity, ease: "easeInOut" },
                                                scale: { duration: 8, repeat: Infinity, ease: "easeInOut" }
                                              }}
                                              className="relative w-32 h-32"
                                            >
                                              <motion.div
                                                animate={{ rotate: [0, 360] }}
                                                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                                                className="absolute inset-0"
                                              >
                                                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 rounded-full opacity-95 shadow-2xl">
                                                  <div className="absolute inset-1 bg-gradient-to-br from-gray-600 to-gray-800 rounded-full"></div>
                                                </div>
                                              </motion.div>
                                            </motion.div>
                                          </div>
                                        </div>
                                      </motion.div>
                                    </motion.div>
                                  </div>
                                </motion.div>
                              </div>
                            </>
                          )}

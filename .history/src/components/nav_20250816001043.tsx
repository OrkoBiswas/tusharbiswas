'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // No custom properties, use Tailwind classes for width/max-width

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
      <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent h-[84px] py-7 px-2">
        {/* Wider navbar using Tailwind max-w-screen-2xl and w-[98vw] */}
        <div className="flex items-center justify-between mx-auto w-[98vw] max-w-[1800px]">
          {/* Logo Design for TUSHAR BISWAS */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center"
          >
            <Link href="/" className="group">
              <motion.div
                className="relative"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                {/* Background accent */}
                <div className="absolute -inset-4 bg-gradient-to-r from-white/5 via-gray-300/10 to-white/5 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Logo container */}
                <div className="relative flex flex-col">
                  {/* Main logo text */}
                  <div className="flex items-baseline gap-2">
                    {/* TUSHAR with modern styling */}
                    <span className="font-black bg-gradient-to-r from-white via-gray-200 to-gray-300 bg-clip-text text-transparent tracking-tight text-[32px] text-white">
                      TUSHAR
                    </span>
                    
                    {/* Decorative dot */}
                    <div className="w-2 h-2 bg-gradient-to-br from-white to-gray-400 rounded-full"></div>
                  </div>
                  
                  {/* BISWAS with different styling */}
                  <div className="flex items-center gap-2 -mt-1">
                    <div className="w-8 h-px bg-gradient-to-r from-white via-gray-400 to-transparent"></div>
                    <span className="font-medium tracking-[0.15em] text-[18px] text-gray-400">
                      BISWAS
                    </span>
                  </div>
                  
                  {/* Professional subtitle */}
                  <div className="font-light tracking-[0.2em] mt-1 opacity-80 text-[12px] text-gray-400">
                    CREATIVE DEVELOPER
                  </div>
                </div>
                
                {/* Hover underline effect */}
                <motion.div
                  className="absolute -bottom-1 left-0 h-px bg-gradient-to-r from-white via-gray-300 to-transparent"
                  initial={{ width: 0, opacity: 0 }}
                  whileHover={{ width: "100%", opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </Link>
          </motion.div>

          {/* Right Side - Say Hello Button and Hamburger Menu */}
          <div className="flex items-center gap-6">
            {/* Say Hello Button */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Link
                href="#contact"
                className="group relative flex items-center gap-3 bg-transparent border-2 border-white text-white rounded-full transition-all duration-300 overflow-hidden px-6 py-3 h-12"
              >
                <span className="relative z-10 font-medium text-sm tracking-wide">
                  Say Hello
                </span>
                <motion.div
                  className="relative z-10"
                  whileHover={{ rotate: 45 }}
                  transition={{ duration: 0.3 }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </motion.div>
                
                <motion.div
                  className="absolute inset-0"
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  style={{ 
                    borderRadius: '9999px',
                    backgroundColor: 'var(--button-hover-bg, #ffffff)'
                  }}
                />
              </Link>
            </motion.div>

            {/* Hamburger Menu Button */}
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              onClick={toggleMenu}
              className="group relative bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg w-12 h-12"
              aria-label="Toggle menu"
            >
              <motion.div className="relative w-6 h-6 flex items-center justify-center">
                <motion.span
                  className="absolute w-5 h-0.5 bg-black"
                  style={{ top: '6px' }}
                  animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.span
                  className="absolute w-5 h-0.5 bg-black"
                  style={{ top: '11px' }}
                  animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.span
                  className="absolute w-5 h-0.5 bg-black"
                  style={{ top: '16px' }}
                  animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </motion.button>
          </div>
        </div>
      </nav>

      {/* Full Screen Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Background Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="fixed inset-0 bg-gray-950 z-40"
              onClick={toggleMenu}
            />

            {/* Cross icon in hamburger position */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              onClick={toggleMenu}
              className="fixed top-6 right-4 md:right-6 z-50 w-12 h-12 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-xl"
              aria-label="Close menu"
            >
              <motion.div className="relative w-6 h-6 flex items-center justify-center">
                <span className="absolute w-5 h-0.5 bg-black rotate-45" />
                <span className="absolute w-5 h-0.5 bg-black -rotate-45" />
              </motion.div>
            </motion.button>

            {/* Menu Content - Wider to match navbar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="fixed z-40 overflow-hidden bg-white rounded-3xl shadow-2xl mx-auto w-[98vw] max-w-[1800px] inset-3"
            >
              <div className="h-full flex">
                {/* Left Section - Menu Items */}
                <div className="flex-1 flex flex-col justify-between p-10">
                  {/* Top - Tagline */}
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex items-center gap-3 mb-12"
                  >
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                      <span className="text-white text-sm">🦄</span>
                    </div>
                    <div className="text-gray-600 text-sm">
                      <div>Innovative design</div>
                      <div>and cutting-edge development</div>
                    </div>
                  </motion.div>

                  {/* Menu Items */}
                  <div className="flex-1 flex flex-col justify-center space-y-6">
                    {menuItems.map((item, index) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{
                          duration: 0.5,
                          delay: index * 0.1 + 0.4,
                          ease: "easeOut"
                        }}
                        className="group"
                      >
                        <Link
                          href={item.href}
                          onClick={toggleMenu}
                          className="flex items-center justify-between py-3 border-b border-gray-300 hover:border-gray-500 transition-colors duration-300"
                        >
                          <motion.span
                            className="text-black text-3xl md:text-4xl lg:text-5xl font-light tracking-tight group-hover:text-gray-600 transition-colors duration-300"
                            whileHover={{ x: 10 }}
                            transition={{ duration: 0.2 }}
                          >
                            {item.label}
                          </motion.span>
                          
                          <motion.div
                            className="text-gray-500 group-hover:text-black transition-colors duration-300"
                            whileHover={{ x: 5 }}
                            transition={{ duration: 0.2 }}
                          >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <circle cx="12" cy="12" r="1" />
                              <circle cx="19" cy="12" r="1" />
                              <circle cx="5" cy="12" r="1" />
                            </svg>
                          </motion.div>
                        </Link>
                      </motion.div>
                    ))}
                  </div>

                  {/* Bottom - Footer */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    className="flex items-center justify-between text-gray-500 text-sm mt-12"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-gray-600">Made with 💛 by</span>
                      <span className="text-black font-medium">Mix_Design</span>
                    </div>
                    <span className="text-gray-600">© 2025</span>
                  </motion.div>
                </div>

                {/* Right Section - Profile Card */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="w-80 flex flex-col justify-center"
                  style={{
                    padding: 'var(--menu-padding, 32px)'
                  }}
                >
                  <div className="mb-6">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.8 }}
                      className="text-right mb-4"
                    >
                      <span className="text-2xl">👋</span>
                      <span className="text-black text-lg ml-2">Nice to see you!</span>
                    </motion.div>
                    
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 1 }}
                      className="text-gray-600 text-right leading-relaxed text-sm"
                    >
                      I&apos;m Tushar Biswas, digital designer and
                      <br />
                      developer based in India
                    </motion.p>
                  </div>

                  {/* Profile Image */}
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0, rotate: -10 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    transition={{ duration: 0.7, delay: 1.2, ease: "easeOut" }}
                    className="relative"
                  >
                    <div className="w-full h-48 bg-gradient-to-br from-gray-100 via-gray-150 to-gray-200 rounded-2xl overflow-hidden relative shadow-2xl">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div
                          animate={{ 
                            rotateY: 360,
                            rotateX: [0, 10, 0],
                            scale: [1, 1.02, 1]
                          }}
                          transition={{ 
                            rotateY: { duration: 25, repeat: Infinity, ease: "linear" },
                            rotateX: { duration: 10, repeat: Infinity, ease: "easeInOut" },
                            scale: { duration: 6, repeat: Infinity, ease: "easeInOut" }
                          }}
                          className="relative w-28 h-28"
                        >
                          <motion.div
                            animate={{ rotate: [0, 360] }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0"
                          >
                            <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 rounded-full opacity-90 shadow-xl">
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
          </>
        )}
      </AnimatePresence>
    </>
  );
}

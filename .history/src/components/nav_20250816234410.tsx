'use client';

import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { PiStarFourFill } from "react-icons/pi";
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [buttonPosition, setButtonPosition] = useState({ top: 0, left: 0 });
  const hamburgerRef = useRef<HTMLButtonElement | null>(null);

  const menuItems = useMemo(() => [
    { label: 'Home', href: '/' },
    { label: 'Works', href: '/works' },
    { label: 'Pages', href: '/pages' },
    { label: 'Insights', href: '/insights' },
    { label: 'Contact', href: '/contact' },
  ], []);

  const updatePosition = useCallback(() => {
    if (hamburgerRef.current) {
      const rect = hamburgerRef.current.getBoundingClientRect();
      setButtonPosition({
        top: rect.top + rect.height / 2,
        left: rect.left + rect.width / 2
      });
    }
  }, []);

  useEffect(() => {
    updatePosition();
    window.addEventListener('resize', updatePosition);
    return () => window.removeEventListener('resize', updatePosition);
  }, [updatePosition]);

  const toggleMenu = useCallback(() => {
    updatePosition();
    setIsOpen(prev => !prev);
  }, [updatePosition]);

  return (
    <MotionConfig reducedMotion="user">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-sm border-b border-white/10 pt-2 sm:pt-4">
        <div className="flex items-center justify-between mx-auto w-[96vw] sm:w-[94vw] max-w-[1650px] h-20 sm:h-24 px-4 sm:px-6">
          {/* Logo section */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center flex-shrink-0"
          >
            <Link href="/" className="group block">
              <div className="relative">
                <div className="absolute -inset-2 sm:-inset-3 bg-gradient-to-r from-white/5 via-gray-200/8 to-white/5 rounded-xl sm:rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative flex flex-col">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="font-black bg-gradient-to-r from-white via-gray-100 to-gray-200 bg-clip-text text-transparent tracking-tight text-[28px] sm:text-[32px] lg:text-[36px] leading-none">
                      TUSHAR
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2 sm:gap-3 -mt-0.5 sm:-mt-1">
                    <div className="w-8 sm:w-10 h-px bg-gradient-to-r from-white/80 via-gray-300/60 to-transparent"></div>
                    <span className="font-semibold tracking-[0.2em] text-[16px] sm:text-[18px] lg:text-[20px] text-gray-300 leading-none">
                      BISWAS
                    </span>
                  </div>
                  
                  <div className="font-light tracking-[0.25em] mt-1 sm:mt-1.5 opacity-90 text-[10px] sm:text-[11px] text-gray-400 leading-none">
                    CREATIVE DEVELOPER
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Right section */}
          <div className="flex items-center gap-4 sm:gap-7">
            {/* Say Hello button */}
            <div className="hidden sm:block">
              <Link
                href="#contact"
                className="group relative flex items-center justify-center gap-3 bg-transparent border-2 border-white text-white rounded-full transition-all duration-300 overflow-hidden px-5 sm:px-7 py-2.5 sm:py-3.5 h-[44px] sm:h-[52px] shadow-lg hover:shadow-xl backdrop-blur-sm"
              >
                <span className="relative z-10 font-semibold text-xs sm:text-sm tracking-wide leading-none">
                  Say Hello
                </span>
                <div className="relative z-10 flex items-center justify-center">
                  <svg
                    width="16"
                    height="16"
                    className="sm:w-[18px] sm:h-[18px]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </div>
                
                <div className="absolute inset-0 bg-white rounded-full scale-0 group-hover:scale-100 transition-transform duration-300" />
              </Link>
            </div>

            {/* Morphing hamburger/cross button */}
            <motion.button
              ref={hamburgerRef}
              onClick={toggleMenu}
              className="relative bg-white rounded-full flex items-center justify-center hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl backdrop-blur-sm border border-gray-100 w-[44px] sm:w-[52px] h-[44px] sm:h-[52px]"
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              <motion.div className="relative flex items-center justify-center w-6 h-6">
                {/* Top line */}
                <motion.span
                  className="absolute w-5 h-0.5 bg-gray-800 rounded-full"
                  animate={isOpen ? 
                    { rotate: 45, y: 0, opacity: 1 } : 
                    { rotate: 0, y: -6, opacity: 1 }
                  }
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                />
                
                {/* Middle line */}
                <motion.span
                  className="absolute w-5 h-0.5 bg-gray-800 rounded-full"
                  animate={isOpen ? 
                    { opacity: 0, x: -10 } : 
                    { opacity: 1, x: 0 }
                  }
                  transition={{ duration: 0.2 }}
                />
                
                {/* Bottom line */}
                <motion.span
                  className="absolute w-5 h-0.5 bg-gray-800 rounded-full"
                  animate={isOpen ? 
                    { rotate: -45, y: 0, opacity: 1 } : 
                    { rotate: 0, y: 6, opacity: 1 }
                  }
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                />
              </motion.div>
            </motion.button>
          </div>
        </div>
      </nav>

      {/* Menu overlay with circular wipe and true glassmorphism */}
      <AnimatePresence mode="wait" initial={false}>
        {isOpen && (
          <>
            {/* Background overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="fixed inset-0 bg-black/60 z-[60]"
              onClick={toggleMenu}
            />

            {/* Menu with circular wipe transition */}
            <motion.div
              initial={{
                clipPath: `circle(0px at ${buttonPosition.left}px ${buttonPosition.top}px)`,
                opacity: 0
              }}
              animate={{
                clipPath: `circle(${Math.max(window?.innerWidth || 1920, window?.innerHeight || 1080) * 1.5}px at ${buttonPosition.left}px ${buttonPosition.top}px)`,
                opacity: 1
              }}
              exit={{
                clipPath: `circle(0px at ${buttonPosition.left}px ${buttonPosition.top}px)`,
                opacity: 0
              }}
              transition={{
                duration: 0.8,
                ease: [0.25, 0.1, 0.25, 1]
              }}
              className="fixed inset-2 sm:inset-4 lg:inset-8 z-[70] overflow-hidden rounded-xl sm:rounded-2xl lg:rounded-3xl"
            >
              {/* Glassmorphism and gradient background restored */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-white/5 to-black/20 backdrop-blur-2xl backdrop-saturate-150 border border-white/10 shadow-2xl" />

              {/* Cross button inside menu overlay, positioned over hamburger */}
              <button
                onClick={toggleMenu}
                style={{
                  position: 'absolute',
                  top: buttonPosition.top - 28,
                  left: buttonPosition.left - 28,
                  zIndex: 100
                }}
                className="bg-white/80 hover:bg-white text-gray-800 rounded-full flex items-center justify-center shadow-lg w-11 h-11 transition-all duration-200 border border-gray-200 backdrop-blur"
                aria-label="Close menu"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>

              <div className="h-full w-full flex flex-col lg:flex-row relative z-10">
                {/* Left section */}
                <div className="flex-1 flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                  {/* Tagline */}
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 }}
                    className="flex items-center gap-3 sm:gap-4 mb-8 sm:mb-12"
                  >
                    <div className="w-8 sm:w-10 h-8 sm:h-10 bg-gradient-to-br from-gray-800 to-black rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg border border-white/10">
                      <span className="text-white text-sm sm:text-base">🦄</span>
                    </div>
                    <div className="text-white text-sm sm:text-base leading-relaxed">
                      <div className="font-semibold">Innovative design</div>
                      <div className="text-xs sm:text-sm opacity-80">and cutting-edge development</div>
                    </div>
                  </motion.div>

                  {/* Menu items */}
                  <div className="flex-1 flex flex-col justify-center space-y-1 sm:space-y-2">
                    {menuItems.map((item, index) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: -60, scale: 0.8 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -60, scale: 0.8 }}
                        transition={{
                          duration: 0.4,
                          delay: index * 0.06 + 0.4,
                          ease: "easeOut"
                        }}
                        className="group"
                      >
                        <Link
                          href={item.href}
                          onClick={toggleMenu}
                          className="flex items-center justify-between py-3 sm:py-5 border-b border-white/10 hover:border-white/30 transition-all duration-200 group rounded-lg hover:bg-white/5 px-2 sm:px-3"
                        >
                          <span className="text-white text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight group-hover:text-white/80 transition-colors duration-200 leading-none">
                            {item.label}
                          </span>
                          
                          <div className="text-white/40 group-hover:text-white transition-colors duration-200">
                            <PiStarFourFill size={24} className="sm:w-[28px] sm:h-[28px]" />
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                  </div>

                  {/* Footer */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.7 }}
                    className="flex flex-col sm:flex-row items-center justify-between text-white/60 text-xs sm:text-sm mt-8 sm:mt-12 pt-4 sm:pt-6 border-t border-white/10 gap-2 sm:gap-0"
                  >
                    <div className="flex items-center gap-2 sm:gap-3">
                      <span className="font-medium">Made with 💛 by</span>
                      <span className="text-white font-semibold">Mix_Design</span>
                    </div>
                    <span className="font-medium">© 2025</span>
                  </motion.div>
                </div>

                {/* Right section - hidden on mobile for performance */}
                <motion.div
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 }}
                  className="hidden lg:flex w-72 xl:w-80 flex-col justify-center border-l border-white/10 p-8 lg:p-10"
                >
                  <div className="mb-6">
                    <div className="text-right mb-5">
                      <span className="text-2xl">👋</span>
                      <span className="text-white text-lg ml-2 font-semibold">Nice to see you!</span>
                    </div>
                    
                    <p className="text-white/80 text-right leading-relaxed font-medium text-sm">
                      I&#39;m Tushar Biswas, digital designer and
                      <br />
                      developer based in India
                    </p>
                  </div>

                  {/* Profile image with glassmorphism */}
                  <div className="relative">
                    <div className="w-full h-48 sm:h-56 bg-white/5 backdrop-blur-xl rounded-2xl overflow-hidden relative shadow-2xl border border-white/10">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative w-24 sm:w-28 h-24 sm:h-28">
                          <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-200 to-gray-400 rounded-full shadow-2xl border border-white/20">
                            <div className="absolute inset-1 bg-gradient-to-br from-gray-100 to-white rounded-full"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

'use client';

import React, { useState, useRef, useEffect } from 'react';
import { HiMenuAlt2, RxCross2 } from './NavIcons';
import { PiStarFourFill } from "react-icons/pi";
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [buttonPosition, setButtonPosition] = useState({ top: 0, left: 0 });
  const hamburgerRef = useRef<HTMLButtonElement | null>(null);

  const menuItems = [
    { label: 'Home', href: '/' },
    { label: 'Works', href: '/works' },
    { label: 'Pages', href: '/pages' },
    { label: 'Insights', href: '/insights' },
    { label: 'Contact', href: '/contact' },
  ];

  useEffect(() => {
    if (hamburgerRef.current) {
      const updatePosition = () => {
        const rect = hamburgerRef.current ? hamburgerRef.current.getBoundingClientRect() : { top: 0, left: 0, height: 0, width: 0 };
        setButtonPosition({
          top: rect.top + rect.height / 2,
          left: rect.left + rect.width / 2
        });
      };

      updatePosition();
      window.addEventListener('resize', updatePosition);
      return () => window.removeEventListener('resize', updatePosition);
    }
  }, []);

  const toggleMenu = () => {
    if (hamburgerRef.current) {
      const rect = hamburgerRef.current.getBoundingClientRect();
      setButtonPosition({
        top: rect.top + rect.height / 2,
        left: rect.left + rect.width / 2
      });
    }
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Responsive navbar with perfect alignment */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-sm border-b border-white/5 pt-2 sm:pt-4">
        <div className="flex items-center justify-between mx-auto w-[96vw] sm:w-[94vw] max-w-[1650px] h-20 sm:h-24 px-4 sm:px-6">
          {/* Responsive logo section */}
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
                <div className="absolute -inset-2 sm:-inset-3 bg-gradient-to-r from-white/8 via-gray-200/12 to-white/8 rounded-xl sm:rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                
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
                
                <motion.div
                  className="absolute -bottom-0.5 left-0 h-0.5 bg-gradient-to-r from-white via-gray-200 to-transparent rounded-full"
                  initial={{ width: 0, opacity: 0 }}
                  whileHover={{ width: "100%", opacity: 1 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                />
              </motion.div>
            </Link>
          </motion.div>

          {/* Responsive right section */}
          <div className="flex items-center gap-4 sm:gap-7">
            {/* Responsive Say Hello button */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
              className="hidden sm:block"
            >
              <Link
                href="#contact"
                className="group relative flex items-center justify-center gap-3 bg-transparent border-2 border-white text-white rounded-full transition-all duration-400 overflow-hidden px-5 sm:px-7 py-2.5 sm:py-3.5 h-[44px] sm:h-[52px] shadow-lg hover:shadow-xl backdrop-blur-sm"
              >
                <span className="relative z-10 font-semibold text-xs sm:text-sm tracking-wide leading-none">
                  Say Hello
                </span>
                <motion.div
                  className="relative z-10 flex items-center justify-center"
                  whileHover={{ rotate: 45, scale: 1.1 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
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
                </motion.div>
                
                <motion.div
                  className="absolute inset-0 bg-white rounded-full"
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />
              </Link>
            </motion.div>

            {/* Responsive hamburger button */}
            <div className="relative">
              <button
                ref={hamburgerRef}
                onClick={toggleMenu}
                className="group relative bg-white rounded-full flex items-center justify-center hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl backdrop-blur-sm border border-gray-100 w-[44px] sm:w-[52px] h-[44px] sm:h-[52px]"
                aria-label={isOpen ? "Close menu" : "Open menu"}
              >
                <HiMenuAlt2 size={22} className="sm:w-[26px] sm:h-[26px] text-gray-800" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Responsive menu overlay with glassmorphism blue background */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <>
            {/* Background overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="fixed inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900 z-[60]"
              onClick={toggleMenu}
            />

            {/* Cross button positioned exactly over hamburger */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8, rotate: -180 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotate: 180 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              onClick={toggleMenu}
              className="fixed bg-white rounded-full flex items-center justify-center hover:scale-105 transition-all duration-300 shadow-xl w-[44px] sm:w-[52px] h-[44px] sm:h-[52px] z-[70]"
              style={{
                top: `${buttonPosition.top - 22}px`,
                left: `${buttonPosition.left - 22}px`
              }}
              aria-label="Close menu"
            >
              <RxCross2 size={22} className="sm:w-[26px] sm:h-[26px] text-gray-800" />
            </motion.button>

            {/* Responsive glassmorphism menu content */}
            <motion.div
              initial={{
                clipPath: `circle(0px at ${buttonPosition.left}px ${buttonPosition.top}px)`,
                opacity: 0
              }}
              animate={{
                clipPath: `circle(${Math.max(window.innerWidth, window.innerHeight) * 1.5}px at ${buttonPosition.left}px ${buttonPosition.top}px)`,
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
              className="fixed inset-2 sm:inset-4 lg:inset-8 z-[60] overflow-hidden rounded-xl sm:rounded-2xl lg:rounded-3xl
                         bg-blue-500/20 backdrop-blur-xl border border-blue-200/30 shadow-2xl
                         bg-gradient-to-br from-blue-400/10 via-blue-500/15 to-blue-600/20"
            >
              <div className="h-full w-full flex flex-col lg:flex-row">
                {/* Responsive left section */}
                <div className="flex-1 flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                  {/* Responsive tagline section */}
                  <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                    className="flex items-center gap-3 sm:gap-4 mb-8 sm:mb-12"
                  >
                    <div className="w-8 sm:w-10 h-8 sm:h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg">
                      <span className="text-white text-sm sm:text-base">🦄</span>
                    </div>
                    <div className="text-white/90 text-sm sm:text-base leading-relaxed">
                      <div className="font-semibold text-white">Innovative design</div>
                      <div className="text-xs sm:text-sm opacity-80">and cutting-edge development</div>
                    </div>
                  </motion.div>

                  {/* Responsive menu items */}
                  <div className="flex-1 flex flex-col justify-center space-y-1 sm:space-y-2">
                    {menuItems.map((item, index) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: -60, scale: 0.8 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -60, scale: 0.8 }}
                        transition={{
                          duration: 0.5,
                          delay: index * 0.08 + 0.4,
                          ease: [0.25, 0.46, 0.45, 0.94]
                        }}
                        className="group"
                      >
                        <Link
                          href={item.href}
                          onClick={toggleMenu}
                          className="flex items-center justify-between py-3 sm:py-5 border-b border-white/20 hover:border-white/40 transition-all duration-400 group rounded-lg hover:bg-white/10 px-2 sm:px-3"
                        >
                          <motion.span
                            className="text-white text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight group-hover:text-white/80 transition-all duration-400 leading-none"
                            whileHover={{ x: 10, scale: 1.02 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                          >
                            {item.label}
                          </motion.span>
                          
                          <motion.div
                            className="text-white/60 group-hover:text-white transition-all duration-400 opacity-60 group-hover:opacity-100"
                            whileHover={{ x: 6, scale: 1.1, rotate: 45 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                          >
                            <PiStarFourFill size={24} className="sm:w-[28px] sm:h-[28px]" />
                          </motion.div>
                        </Link>
                      </motion.div>
                    ))}
                  </div>

                  {/* Responsive footer */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
                    className="flex flex-col sm:flex-row items-center justify-between text-white/70 text-xs sm:text-sm mt-8 sm:mt-12 pt-4 sm:pt-6 border-t border-white/20 gap-2 sm:gap-0"
                  >
                    <div className="flex items-center gap-2 sm:gap-3">
                      <span className="text-white/80 font-medium">Made with 💛 by</span>
                      <span className="text-white font-semibold">Mix_Design</span>
                    </div>
                    <span className="text-white/80 font-medium">© 2025</span>
                  </motion.div>
                </div>

                {/* Responsive right section - hidden on mobile */}
                <motion.div
                  initial={{ opacity: 0, x: 60, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 60, scale: 0.9 }}
                  transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
                  className="hidden lg:flex w-72 xl:w-80 flex-col justify-center border-l border-white/20 p-8 lg:p-10"
                >
                  <div className="mb-6">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
                      className="text-right mb-5"
                    >
                      <span className="text-2xl">👋</span>
                      <span className="text-white text-lg ml-2 font-semibold">Nice to see you!</span>
                    </motion.div>
                    
                    <motion.p
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.9, ease: "easeOut" }}
                      className="text-white/80 text-right leading-relaxed font-medium text-sm"
                    >
                      I&#39;m Tushar Biswas, digital designer and
                      <br />
                      developer based in India
                    </motion.p>
                  </div>

                  {/* Responsive profile image */}
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0, rotate: -20 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    transition={{ duration: 0.8, delay: 1.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="relative"
                  >
                    <div className="w-full h-48 sm:h-56 bg-gradient-to-br from-blue-100/20 via-blue-200/15 to-blue-300/10 rounded-2xl overflow-hidden relative shadow-2xl border border-white/20 backdrop-blur-sm">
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
                          className="relative w-24 sm:w-28 h-24 sm:h-28"
                        >
                          <motion.div
                            animate={{ rotate: [0, 360] }}
                            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0"
                          >
                            <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-100 to-blue-200 rounded-full opacity-95 shadow-2xl">
                              <div className="absolute inset-1 bg-gradient-to-br from-blue-50 to-white rounded-full"></div>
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

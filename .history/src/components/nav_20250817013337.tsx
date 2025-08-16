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
      {/* Navbar moved lower with pt-4 and increased height */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-sm border-b border-white/5 pt-2 sm:pt-4">
        <div className="flex items-center justify-between mx-auto w-full max-w-[1650px] h-16 sm:h-20 md:h-24 px-3 sm:px-6">
          {/* Logo section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex items-center flex-shrink-0"
          >
            <Link href="/" className="group block">
              <div className="relative">
                <div className="relative flex flex-col">
                  <div className="flex items-center gap-2">
                    {/* Creative flat logo icon */}
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-gray-300"><rect x="2" y="7" width="20" height="10" rx="3" fill="#f3f4f6"/><rect x="6" y="10" width="12" height="4" rx="2" fill="#e5e7eb"/><circle cx="12" cy="12" r="2.5" fill="#d1d5db"/></svg>
                    <span className="font-black text-[24px] sm:text-[32px] md:text-[36px] leading-none text-gray-200 tracking-tight select-none" style={{letterSpacing: '-0.04em'}}>
                      TUSHAR
                    </span>
                  </div>

                  <div className="flex items-center gap-2 -mt-1">
                    <div className="w-10 h-px bg-gradient-to-r from-gray-200 via-gray-400 to-transparent"></div>
                    <span className="font-semibold tracking-[0.18em] text-[14px] sm:text-[18px] md:text-[20px] text-gray-400 leading-none select-none">
                      BISWAS
                    </span>
                  </div>

                  <div className="font-semibold tracking-[0.15em] mt-1.5 opacity-90 text-[10px] sm:text-[12px] md:text-[13px] text-gray-300 leading-none uppercase select-none">
                    Digital Marketing Expert
                  </div>
                </div>
                
                {/* No hover underline or effect */}
              </div>
            </Link>
          </motion.div>

          {/* Right section */}
          <div className="flex items-center gap-3 sm:gap-5 md:gap-7">
            {/* Say Hello button */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            >
              <Link
                href="#contact"
                className="group relative flex items-center justify-center gap-2 sm:gap-3 bg-transparent border-2 border-white text-white rounded-full transition-all duration-400 overflow-hidden px-4 sm:px-7 py-2.5 sm:py-3.5 h-[40px] sm:h-[52px] shadow-lg hover:shadow-xl backdrop-blur-sm text-xs sm:text-sm"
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
                
                <motion.div
                  className="absolute inset-0 bg-white rounded-full"
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />
              </Link>
            </motion.div>

            {/* Hamburger button - no initial animation */}
            <div className="relative">
              <button
                ref={hamburgerRef}
                onClick={toggleMenu}
                className="group relative bg-white rounded-full flex items-center justify-center hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl backdrop-blur-sm border border-gray-100 w-[40px] h-[40px] sm:w-[52px] sm:h-[52px]"
                aria-label={isOpen ? "Close menu" : "Open menu"}
              >
                <HiMenuAlt2 size={26} className="text-gray-800" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Menu overlay with circular wipe from hamburger */}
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

            {/* Cross button positioned exactly over hamburger - appears immediately */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8, rotate: -180 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotate: 180 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              onClick={toggleMenu}
              className="fixed bg-white rounded-full flex items-center justify-center hover:scale-105 transition-all duration-300 shadow-xl w-[40px] h-[40px] sm:w-[52px] sm:h-[52px] z-[70]"
              style={{
                top: `${buttonPosition.top - 20}px`,
                left: `${buttonPosition.left - 20}px`
              }}
              aria-label="Close menu"
            >
              <RxCross2 size={22} className="text-gray-800" />
            </motion.button>

            {/* Menu content with circular wipe from hamburger position */}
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
              className="fixed inset-x-2 sm:inset-x-8 md:inset-x-16 bottom-2 sm:bottom-8 md:bottom-16 top-2 sm:top-4 z-[60] bg-white rounded-lg overflow-hidden"
            >
              <div className="h-full w-full flex flex-col md:flex-row">
                {/* Left section with reduced padding */}
                <div className="flex-1 flex flex-col justify-between p-4 sm:p-8 lg:p-10 min-w-0">
                  {/* Tagline section */}
                  <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                    className="flex items-center gap-4 mb-12"
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                      <span className="text-white text-base">🦄</span>
                    </div>
                    <div className="text-gray-600 text-sm leading-relaxed">
                      <div className="font-semibold text-gray-800">Innovative design</div>
                      <div className="text-xs opacity-80">and cutting-edge development</div>
                    </div>
                  </motion.div>

                  {/* Menu items with PiStarFourFill icon and staggered animation */}
                  <div className="flex-1 flex flex-col justify-center space-y-1 min-w-0">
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
                          className="flex items-center justify-between py-3 sm:py-5 border-b border-gray-200 hover:border-gray-400 transition-all duration-400 group rounded-lg hover:bg-gray-50/50 px-2 sm:px-3"
                        >
                          <motion.span
                            className="text-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight group-hover:text-gray-600 transition-all duration-400 leading-none truncate"
                            whileHover={{ x: 15, scale: 1.02 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                          >
                            {item.label}
                          </motion.span>
                          
                          <motion.div
                            className="text-gray-400 group-hover:text-black transition-all duration-400 opacity-60 group-hover:opacity-100"
                            whileHover={{ x: 8, scale: 1.1, rotate: 45 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                          >
                            <PiStarFourFill size={20} className="sm:w-7 sm:h-7" />
                          </motion.div>
                        </Link>
                      </motion.div>
                    ))}
                  </div>

                  {/* Footer */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
                    className="flex flex-col sm:flex-row items-center justify-between text-gray-500 text-xs sm:text-sm mt-8 sm:mt-12 pt-4 sm:pt-6 border-t border-gray-200 gap-2 sm:gap-0"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-gray-600 font-medium">Made by</span>
                      <a href="https://www.orkobiswas.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-semibold">Orko Biswas</a>
                    </div>
                    <span className="text-gray-600 font-medium">© 2025</span>
                  </motion.div>
                </div>

                {/* Right section with reduced padding */}
                <motion.div
                  initial={{ opacity: 0, x: 60, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 60, scale: 0.9 }}
                  transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
                  className="w-full md:w-80 flex flex-col justify-center border-t md:border-t-0 md:border-l border-gray-100 p-4 sm:p-8 lg:p-10 min-w-0"
                >
                  <div className="mb-6">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
                      className="text-right mb-3 sm:mb-5"
                    >
                      <span className="text-2xl">👋</span>
                      <span className="text-black text-lg ml-2 font-semibold">Nice to see you!</span>
                    </motion.div>
                    
                    <motion.p
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.9, ease: "easeOut" }}
                      className="text-gray-600 text-right leading-relaxed font-medium text-xs sm:text-sm"
                    >
                      I&#39;m Tushar Biswas, digital designer and
                      <br />
                      developer based in India
                    </motion.p>
                  </div>

                  {/* Profile image */}
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0, rotate: -20 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    transition={{ duration: 0.8, delay: 1.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="relative"
                  >
                    <div className="w-full h-56 bg-gradient-to-br from-gray-50 via-gray-100 to-gray-150 rounded-2xl overflow-hidden relative shadow-2xl border border-gray-200">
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
                          className="relative w-20 h-20 sm:w-28 sm:h-28"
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
          </>
        )}
      </AnimatePresence>
    </>
  );
}

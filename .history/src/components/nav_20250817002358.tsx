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
      <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-sm border-b border-white/5 pt-4">
        <div className="flex items-center justify-between mx-auto w-[96vw] max-w-[1650px] h-24 px-6">
          {/* Logo section */}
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
                <div className="absolute -inset-3 bg-gradient-to-r from-white/8 via-gray-200/12 to-white/8 rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                
                <div className="relative flex flex-col">
                  <div className="flex items-center gap-3">
                    {/* Marketing icon */}
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-cyan-400"><path d="M3 12l18-6v12l-18-6z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><circle cx="7" cy="12" r="2" fill="currentColor" /></svg>
                    <span className="font-black bg-gradient-to-r from-cyan-400 via-blue-500 to-teal-400 bg-clip-text text-transparent tracking-tight text-[36px] leading-none">
                      TUSHAR
                    </span>
                  </div>

                  <div className="flex items-center gap-3 -mt-1">
                    <div className="w-10 h-px bg-gradient-to-r from-cyan-400 via-blue-400 to-transparent"></div>
                    <span className="font-semibold tracking-[0.2em] text-[20px] text-cyan-400 leading-none">
                      BISWAS
                    </span>
                  </div>

                  <div className="font-semibold tracking-[0.18em] mt-1.5 opacity-95 text-[13px] text-blue-400 leading-none uppercase">
                    Digital Marketing Expert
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

          {/* Right section */}
          <div className="flex items-center gap-7">
            {/* Say Hello button */}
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
                className="group relative bg-white rounded-full flex items-center justify-center hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl backdrop-blur-sm border border-gray-100 w-[52px] h-[52px]"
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
              className="fixed bg-white rounded-full flex items-center justify-center hover:scale-105 transition-all duration-300 shadow-xl w-[52px] h-[52px] z-[70]"
              style={{
                top: `${buttonPosition.top - 26}px`,
                left: `${buttonPosition.left - 26}px`
              }}
              aria-label="Close menu"
            >
              <RxCross2 size={26} className="text-gray-800" />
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
              className="fixed inset-x-16 bottom-16 top-4 z-[60] bg-white rounded-lg overflow-hidden"
            >
              <div className="h-full w-full flex">
                {/* Left section with reduced padding */}
                <div className="flex-1 flex flex-col justify-between p-8 lg:p-10">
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
                  <div className="flex-1 flex flex-col justify-center space-y-1">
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
                          className="flex items-center justify-between py-5 border-b border-gray-200 hover:border-gray-400 transition-all duration-400 group rounded-lg hover:bg-gray-50/50 px-3"
                        >
                          <motion.span
                            className="text-black text-4xl md:text-5xl lg:text-6xl font-light tracking-tight group-hover:text-gray-600 transition-all duration-400 leading-none"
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
                            <PiStarFourFill size={28} />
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
                    className="flex items-center justify-between text-gray-500 text-sm mt-12 pt-6 border-t border-gray-200"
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
                  className="w-80 flex flex-col justify-center border-l border-gray-100 p-8 lg:p-10"
                >
                  <div className="mb-6">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
                      className="text-right mb-5"
                    >
                      <span className="text-2xl">👋</span>
                      <span className="text-black text-lg ml-2 font-semibold">Nice to see you!</span>
                    </motion.div>
                    
                    <motion.p
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.9, ease: "easeOut" }}
                      className="text-gray-600 text-right leading-relaxed font-medium text-sm"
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
                          className="relative w-28 h-28"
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

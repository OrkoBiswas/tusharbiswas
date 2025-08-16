'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: 'HOME', href: '/' },
    { label: 'WORKS', href: '/works' },
    { label: 'INSIGHTS', href: '/insights' },
    { label: 'CONTACTS', href: '/contacts' },
    { label: 'ABOUT', href: '/about' },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 p-6">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          {/* Logo - TUSHAR BISWAS */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center"
          >
            <Link href="/" className="group">
              <motion.div
                className="text-white font-black tracking-wider"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <span className="text-2xl md:text-3xl bg-gradient-to-r from-white via-blue-400 to-purple-500 bg-clip-text text-transparent">
                  TUSHAR
                </span>
                <br />
                <span className="text-lg md:text-xl text-gray-300 font-light tracking-[0.3em]">
                  BISWAS
                </span>
              </motion.div>
              
              {/* Subtle underline effect */}
              <motion.div
                className="h-0.5 bg-gradient-to-r from-blue-400 to-purple-500"
                initial={{ width: 0 }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
              />
            </Link>
          </motion.div>

          {/* Right Side - Say Hello Button and Hamburger Menu */}
          <div className="flex items-center gap-4">
            {/* Say Hello Button */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Link
                href="#contact"
                className="group relative flex items-center gap-3 px-6 py-3 bg-transparent border-2 border-white rounded-full text-white hover:bg-white hover:text-black transition-all duration-300 overflow-hidden"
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
                
                {/* Hover effect background */}
                <motion.div
                  className="absolute inset-0 bg-white"
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  style={{ borderRadius: '9999px' }}
                />
              </Link>
            </motion.div>

            {/* Hamburger Menu Button */}
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              onClick={toggleMenu}
              className="group relative w-12 h-12 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg"
              aria-label="Toggle menu"
            >
              <div className="flex flex-col items-center justify-center w-6 h-6">
                <motion.span
                  className="block w-5 h-0.5 bg-black mb-1"
                  animate={isOpen ? { rotate: 45, y: 2 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.span
                  className="block w-5 h-0.5 bg-black mb-1"
                  animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.span
                  className="block w-5 h-0.5 bg-black"
                  animate={isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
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
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/95 backdrop-blur-md z-40"
              onClick={toggleMenu}
            />

            {/* Menu Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="fixed inset-0 z-40 flex items-center justify-center"
            >
              <div className="text-center">
                {/* Menu Items */}
                <div className="space-y-8">
                  {menuItems.map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 30 }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.1 + 0.2,
                        ease: "easeOut"
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={toggleMenu}
                        className="group relative block"
                      >
                        <motion.h2
                          className="text-white text-4xl md:text-6xl lg:text-8xl font-black tracking-tight hover:text-transparent bg-gradient-to-r from-white via-gray-300 to-white bg-clip-text transition-all duration-300"
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.2 }}
                        >
                          {item.label}
                        </motion.h2>
                        
                        {/* Underline effect */}
                        <motion.div
                          className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-1 bg-white"
                          initial={{ width: 0 }}
                          whileHover={{ width: "100%" }}
                          transition={{ duration: 0.3 }}
                        />
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {/* Bottom Section */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 30 }}
                  transition={{ duration: 0.4, delay: 0.8 }}
                  className="mt-16 pt-8 border-t border-gray-700"
                >
                  <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-gray-400">
                    <motion.a
                      href="mailto:hello@agency.com"
                      className="hover:text-white transition-colors duration-300"
                      whileHover={{ scale: 1.05 }}
                    >
                      hello@agency.com
                    </motion.a>
                    <motion.a
                      href="tel:+1234567890"
                      className="hover:text-white transition-colors duration-300"
                      whileHover={{ scale: 1.05 }}
                    >
                      +1 (234) 567-890
                    </motion.a>
                    <div className="flex gap-4">
                      {['Twitter', 'LinkedIn', 'Instagram'].map((social) => (
                        <motion.a
                          key={social}
                          href={`#${social.toLowerCase()}`}
                          className="hover:text-white transition-colors duration-300"
                          whileHover={{ scale: 1.1 }}
                        >
                          {social}
                        </motion.a>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Decorative Elements */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-white rounded-full z-30"
            />
            
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.05 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white rounded-full z-30"
            />
          </>
        )}
      </AnimatePresence>
    </>
  );
}

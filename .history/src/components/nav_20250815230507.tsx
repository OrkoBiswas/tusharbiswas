'use client';

import { useState } from 'react';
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
              transition={{ duration: 0.5 }}
              className="fixed inset-0 bg-gray-900 z-40"
              onClick={toggleMenu}
            />

            {/* Close Button */}
            <motion.button
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              onClick={toggleMenu}
              className="fixed top-8 right-8 z-50 w-10 h-10 flex items-center justify-center text-white hover:text-gray-300 transition-colors"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </motion.button>

            {/* Menu Content */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="fixed inset-0 z-40 overflow-hidden"
            >
              <div className="h-full flex">
                {/* Left Section - Menu Items */}
                <div className="flex-1 flex flex-col justify-between p-12">
                  {/* Top - Tagline */}
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex items-center gap-3 mb-16"
                  >
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                      <span className="text-white text-sm">🦄</span>
                    </div>
                    <div className="text-gray-400 text-sm">
                      <div>Innovative design</div>
                      <div>and cutting-edge development</div>
                    </div>
                  </motion.div>

                  {/* Menu Items */}
                  <div className="flex-1 flex flex-col justify-center space-y-8">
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
                          className="flex items-center justify-between py-4 border-b border-gray-700 hover:border-gray-500 transition-colors duration-300"
                        >
                          <motion.span
                            className="text-white text-4xl md:text-5xl lg:text-6xl font-light tracking-tight group-hover:text-gray-300 transition-colors duration-300"
                            whileHover={{ x: 10 }}
                            transition={{ duration: 0.2 }}
                          >
                            {item.label}
                          </motion.span>
                          
                          <motion.div
                            className="text-gray-400 group-hover:text-white transition-colors duration-300"
                            whileHover={{ x: 5 }}
                            transition={{ duration: 0.2 }}
                          >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
                     className="flex items-center justify-between text-gray-500 text-sm mt-16"
                   >
                     <div className="flex items-center gap-2">
                       <span>Made with 💛 by</span>
                       <span className="text-white font-medium">Mix_Design</span>
                     </div>
                     <span>© 2025</span>
                   </motion.div>
                </div>

                {/* Right Section - Profile Card */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="w-96 p-12 flex flex-col justify-center"
                >
                  <div className="mb-8">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.8 }}
                      className="text-right mb-4"
                    >
                      <span className="text-2xl">👋</span>
                      <span className="text-white text-lg ml-2">Nice to see you!</span>
                    </motion.div>
                    
                                         <motion.p
                       initial={{ opacity: 0, y: 20 }}
                       animate={{ opacity: 1, y: 0 }}
                       transition={{ duration: 0.5, delay: 1 }}
                       className="text-gray-400 text-right leading-relaxed"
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
                    <div className="w-full h-64 bg-gray-200 rounded-2xl overflow-hidden relative">
                      {/* Placeholder for profile image - replace with your actual image */}
                      <div className="absolute inset-0 bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                        <div className="w-24 h-24 bg-gray-600 rounded-full opacity-50"></div>
                      </div>
                      
                      {/* Abstract shape overlay matching the design */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                          className="w-32 h-32 border-4 border-gray-600 rounded-full opacity-30"
                        />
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

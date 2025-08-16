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
        {/* Much narrower container - 3x less wide */}
        <div className="flex items-center justify-between max-w-6xl mx-auto px-8">
          {/* Updated Unique Logo Design */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center"
          >
            <Link href="/" className="group">
              <motion.div
                className="relative"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                {/* Geometric accent behind logo */}
                <div className="absolute -inset-2 bg-gradient-to-r from-white/5 via-gray-400/10 to-white/5 rounded-lg blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative text-white font-black tracking-wider">
                  {/* Main logo text with unique styling */}
                  <div className="flex items-center gap-1">
                    <span className="text-3xl md:text-4xl font-black bg-gradient-to-r from-white via-gray-300 to-white bg-clip-text text-transparent">
                      T
                    </span>
                    <div className="w-1 h-8 bg-gradient-to-b from-white to-gray-400 mx-1"></div>
                    <span className="text-lg md:text-xl font-bold text-gray-300 tracking-[0.2em]">
                      BISWAS
                    </span>
                  </div>
                  
                  {/* Subtitle */}
                  <div className="text-xs text-gray-400 font-normal tracking-[0.3em] mt-1 ml-1">
                    DIGITAL CREATOR
                  </div>
                </div>
                
                {/* Animated underline */}
                <motion.div
                  className="h-0.5 bg-gradient-to-r from-white via-gray-400 to-white mt-1"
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
              <motion.div
                className="relative w-6 h-6 flex items-center justify-center"
                animate={isOpen ? { rotate: 180 } : { rotate: 0 }}
                transition={{ duration: 0.3 }}
              >
                {isOpen ? (
                  // Cross icon when menu is open
                  <>
                    <motion.span
                      className="absolute w-5 h-0.5 bg-black"
                      initial={{ rotate: 0 }}
                      animate={{ rotate: 45 }}
                      transition={{ duration: 0.3 }}
                    />
                    <motion.span
                      className="absolute w-5 h-0.5 bg-black"
                      initial={{ rotate: 0 }}
                      animate={{ rotate: -45 }}
                      transition={{ duration: 0.3 }}
                    />
                  </>
                ) : (
                  // Hamburger lines when menu is closed
                  <>
                    <motion.span
                      className="absolute w-5 h-0.5 bg-black"
                      style={{ top: '6px' }}
                    />
                    <motion.span
                      className="absolute w-5 h-0.5 bg-black"
                      style={{ top: '11px' }}
                    />
                    <motion.span
                      className="absolute w-5 h-0.5 bg-black"
                      style={{ top: '16px' }}
                    />
                  </>
                )}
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

            {/* Cross icon in same hamburger position when menu is open */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              onClick={toggleMenu}
              className="fixed top-6 right-6 md:right-14 z-50 w-12 h-12 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-xl"
              aria-label="Close menu"
            >
              <motion.div className="relative w-6 h-6 flex items-center justify-center">
                <span className="absolute w-5 h-0.5 bg-black rotate-45" />
                <span className="absolute w-5 h-0.5 bg-black -rotate-45" />
              </motion.div>
            </motion.button>

            {/* Menu Content */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="fixed inset-6 z-40 overflow-hidden bg-white rounded-3xl shadow-2xl"
            >
              <div className="h-full flex">
                {/* Left Section - Menu Items */}
                <div className="flex-1 flex flex-col justify-between p-12 lg:p-16">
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
                    <div className="text-gray-600 text-sm">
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
                          className="flex items-center justify-between py-4 border-b border-gray-300 hover:border-gray-500 transition-colors duration-300"
                        >
                          <motion.span
                            className="text-black text-4xl md:text-5xl lg:text-6xl font-light tracking-tight group-hover:text-gray-600 transition-colors duration-300"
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
                  className="w-96 p-12 lg:p-16 flex flex-col justify-center"
                >
                  <div className="mb-8">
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
                      className="text-gray-600 text-right leading-relaxed"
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
                    <div className="w-full h-64 bg-gradient-to-br from-gray-100 via-gray-150 to-gray-200 rounded-2xl overflow-hidden relative shadow-2xl">
                      {/* 3D Intertwined Ropes/Double Helix Structure */}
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
                          className="relative w-36 h-36"
                        >
                          {/* Main intertwined structure - First rope */}
                          <motion.div
                            animate={{ rotate: [0, 360] }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0"
                          >
                            {/* Rope 1 - Main strand */}
                            <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 rounded-full opacity-90 shadow-xl">
                              <div className="absolute inset-1 bg-gradient-to-br from-gray-600 to-gray-800 rounded-full"></div>
                            </div>
                            
                            {/* Rope 1 - Twisted overlay */}
                            <div className="absolute inset-2 bg-gradient-to-br from-gray-700 via-gray-600 to-gray-800 rounded-full opacity-80"
                                 style={{ clipPath: 'polygon(50% 0%, 100% 20%, 100% 80%, 50% 100%, 0% 80%, 0% 20%)' }}>
                              <div className="absolute inset-1 bg-gradient-to-br from-gray-500 to-gray-700 rounded-full"></div>
                            </div>
                          </motion.div>
                          
                          {/* Second intertwined rope */}
                          <motion.div
                            animate={{ rotate: [0, -360] }}
                            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0"
                          >
                            {/* Rope 2 - Secondary strand */}
                            <div className="absolute inset-1 bg-gradient-to-br from-gray-700 via-gray-600 to-gray-800 rounded-full opacity-85 shadow-lg">
                              <div className="absolute inset-1 bg-gradient-to-br from-gray-500 to-gray-700 rounded-full"></div>
                            </div>
                            
                            {/* Rope 2 - Twisted overlay */}
                            <div className="absolute inset-2 bg-gradient-to-br from-gray-600 via-gray-500 to-gray-700 rounded-full opacity-75"
                                 style={{ clipPath: 'polygon(50% 0%, 100% 30%, 100% 70%, 50% 100%, 0% 70%, 0% 30%)' }}>
                              <div className="absolute inset-1 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full"></div>
                            </div>
                          </motion.div>
                          
                          {/* Central core structure */}
                          <div className="absolute inset-4 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 rounded-full opacity-90 shadow-inner">
                            <div className="absolute inset-1 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full"></div>
                          </div>
                          
                          {/* Highlight reflections - multiple light sources */}
                          <div className="absolute top-3 left-3 w-10 h-10 bg-gradient-to-br from-white via-gray-100 to-transparent rounded-full opacity-70 blur-sm"></div>
                          <div className="absolute bottom-5 right-5 w-8 h-8 bg-gradient-to-br from-white via-gray-200 to-transparent rounded-full opacity-50 blur-sm"></div>
                          <div className="absolute top-1/2 left-2 w-6 h-6 bg-gradient-to-br from-white to-transparent rounded-full opacity-40 blur-sm transform -translate-y-1/2"></div>
                          
                          {/* Geometric accent elements - cross pattern */}
                          <motion.div
                            animate={{ rotate: [0, -360] }}
                            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0"
                          >
                            <div className="absolute top-0 left-1/2 w-1 h-10 bg-gradient-to-b from-gray-400 to-transparent transform -translate-x-1/2"></div>
                            <div className="absolute bottom-0 left-1/2 w-1 h-10 bg-gradient-to-b from-transparent to-gray-400 transform -translate-x-1/2"></div>
                            <div className="absolute left-0 top-1/2 w-10 h-1 bg-gradient-to-r from-gray-400 to-transparent transform -translate-y-1/2"></div>
                            <div className="absolute right-0 top-1/2 w-10 h-1 bg-gradient-to-r from-transparent to-gray-400 transform -translate-y-1/2"></div>
                          </motion.div>
                          
                          {/* Subtle texture overlay */}
                          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-gray-600 to-transparent opacity-20 rounded-full"></div>
                        </motion.div>
                      </div>
                      
                      {/* Background geometric patterns - more subtle */}
                      <div className="absolute inset-0 opacity-15">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                          className="absolute top-6 left-6 w-20 h-20 border border-gray-400 rounded-full"
                        />
                        <motion.div
                          animate={{ rotate: -360 }}
                          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                          className="absolute bottom-6 right-6 w-16 h-16 border border-gray-400 rounded-full"
                        />
                        <motion.div
                          animate={{ rotate: 180 }}
                          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
                          className="absolute top-1/2 left-1/2 w-12 h-12 border border-gray-400 rounded-full transform -translate-x-1/2 -translate-y-1/2"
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

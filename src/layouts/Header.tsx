import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiBell, FiUser, FiMenu, FiX, FiLogIn } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi';
import { HeaderProps, LevelColorMap, NavLink } from '../types/header.type';

const Header: React.FC<HeaderProps> = ({
  activeSection,
  setActiveSection,
  isLoggedIn,
  userLevel,
  notifications,
  setIsModalOpen
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false); // 🔥 NEW

  const navLinks: NavLink[] = [
    { id: 'how-it-works', label: 'How It Works' },
    { id: 'benefits', label: 'Benefits' },
    { id: 'gamification', label: 'Gamification' },
    { id: 'insights', label: 'Insights' },
    { id: 'cta', label: 'Get Started' }
  ];

  const levelColors: LevelColorMap = {
    Bronze: 'from-amber-600 to-amber-800',
    Silver: 'from-gray-400 to-gray-600',
    Gold: 'from-yellow-400 to-yellow-600'
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
      setIsMenuOpen(false);
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <motion.div
            className="flex items-center space-x-2 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            onClick={() => scrollToSection('home')}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <HiSparkles className="text-white text-xl" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              NeoBankers
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <motion.button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors relative ${
                  activeSection === link.id
                    ? 'text-blue-600'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {link.label}
                {activeSection === link.id && (
                  <motion.div
                    layoutId="activeSection"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-600"
                    initial={false}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </nav>

          {/* RIGHT SIDE */}
          <div className="flex items-center space-x-3">
            {isLoggedIn ? (
              <>
                {/* USER LEVEL */}
                <motion.div
                  className={`hidden sm:flex items-center space-x-1 px-3 py-1.5 rounded-full bg-gradient-to-r ${levelColors[userLevel]} text-white text-xs font-semibold shadow-md`}
                  whileHover={{ scale: 1.05 }}
                >
                  <HiSparkles className="text-sm" />
                  <span>{userLevel}</span>
                </motion.div>

                {/* NOTIFICATIONS */}
                <div className="relative">
                  <motion.button
                    className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                  >
                    <FiBell className="text-gray-600 text-xl" />

                    {notifications > 0 && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center"
                      >
                        {notifications}
                      </motion.span>
                    )}
                  </motion.button>

                  {/* 🔥 NOTIFICATION DROPDOWN */}
                  <AnimatePresence>
                    {isNotificationsOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute right-0 mt-2 w-64 bg-white shadow-md rounded-lg border border-gray-200 p-3 z-50"
                      >
                        <p className="text-sm font-semibold text-gray-700 mb-2">
                          Notifications
                        </p>

                        {/* Notification 1 */}
                        <div className="p-3 rounded-md bg-blue-50 border border-blue-100 mb-2">
                          <p className="text-sm text-gray-700">
                            🔔 <strong>Deadline alert:</strong>  
                            Pay before <strong>20 November</strong> to earn +10 points!
                          </p>
                        </div>

                        {/* Notification 2 */}
                        <div className="p-3 rounded-md bg-green-50 border border-green-100">
                          <p className="text-sm text-gray-700">
                            ⭐ You unlocked a new reward — check your Gamification section!
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* PROFILE ICON */}
                <motion.button
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FiUser className="text-gray-600 text-xl" />
                </motion.button>
              </>
            ) : (
              <motion.button
                onClick={() => setIsModalOpen(true)}
                className="hidden md:flex items-center space-x-2 px-5 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium shadow-md hover:shadow-lg transition-shadow"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiLogIn className="text-lg" />
                <span>Login / Register</span>
              </motion.button>
            )}

            {/* MOBILE MENU TOGGLE */}
            <motion.button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {isMenuOpen ? (
                <FiX className="text-gray-600 text-2xl" />
              ) : (
                <FiMenu className="text-gray-600 text-2xl" />
              )}
            </motion.button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-200 bg-white"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <motion.button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-colors ${
                    activeSection === link.id
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                  whileTap={{ scale: 0.98 }}
                >
                  {link.label}
                </motion.button>
              ))}

              {/* Login Button Mobile */}
              {!isLoggedIn && (
                <motion.button
                  onClick={() => {
                    setIsModalOpen(true);
                    setIsMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium mt-4"
                  whileTap={{ scale: 0.98 }}
                >
                  <FiLogIn />
                  <span>Login / Register</span>
                </motion.button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;

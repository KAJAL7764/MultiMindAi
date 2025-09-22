
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Menu, X } from "lucide-react";
import { useClerk, UserButton, useUser } from '@clerk/clerk-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const navigate = useNavigate();
  const { user } = useUser();
  const { openSignIn } = useClerk();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.nav
      className="fixed z-50 w-full px-6 py-3 sm:px-20 xl:px-32 flex items-center justify-between backdrop-blur-xl bg-black/40 border-b border-white/10"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Logo */}
      <div
        onClick={() => navigate('/')}
        className="flex items-center gap-2 cursor-pointer"
      >
        <i className="fas fa-robot fa-2x text-white" />
        <span className="text-xl font-bold text-white ml-2">MultiMind AI</span>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-8">
        <button onClick={() => navigate('/about')} className="text-white hover:text-purple-300 transition duration-200">
          About
        </button>
        <button onClick={() => navigate('/pricing')} className="text-white hover:text-purple-300 transition duration-200">
          Pricing
        </button>
        {user ? (
          <UserButton />
        ) : (
          <button
            onClick={openSignIn}
            className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold px-4 py-2 rounded-full flex items-center gap-2 transition duration-300"
          >
            Get Started <ArrowRight size={18} />
          </button>
        )}
      </div>

      {/* Hamburger Icon */}
      <div className="md:hidden">
        <button onClick={() => setMenuOpen(!menuOpen)} className="text-white">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="absolute top-16 left-0 w-full bg-[#0e1231] px-6 py-4 flex flex-col gap-4 md:hidden border-t border-white/10 z-40"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <button onClick={() => { navigate('/about'); setMenuOpen(false); }} className="text-white hover:text-purple-300 transition duration-200 text-left">
              About
            </button>
            <button onClick={() => { navigate('/pricing'); setMenuOpen(false); }} className="text-white hover:text-purple-300 transition duration-200 text-left">
              Pricing
            </button>
            {user ? (
              <div className="pt-2">
                <UserButton />
              </div>
            ) : (
              <button
                onClick={() => { openSignIn(); setMenuOpen(false); }}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold px-4 py-2 rounded-full flex items-center gap-2 transition duration-300"
              >
                Get Started <ArrowRight size={18} />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}



import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MdOutlineSmartToy, MdContentPasteSearch, MdImage } from 'react-icons/md';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="relative w-full min-h-screen px-4 sm:px-20 xl:px-32 bg-black text-white">
    
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://media.istockphoto.com/id/2157013127/photo/artificial-intelligence-machine-learning-natural-language-processing-data-technology.webp?a=1&b=1&s=612x612&w=0&k=20&c=6-oKLPrOfKgGOwlKFiS7LA01Cawy1CvudFFIrAARkXU=')",
        }}
      ></div>

      
      <div className="absolute inset-0 bg-gradient-to-b from-black via-slate-900 to-purple-950 opacity-80"></div>


      <div className="relative z-20 flex flex-col items-center justify-center min-h-screen text-center pt-24">
        <motion.h1
          className="text-4xl sm:text-6xl font-bold leading-tight text-white max-w-4xl"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Create Intelligent Content with{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-sky-400">
            MultiMind AI
          </span>
        </motion.h1>

        <motion.p
          className="mt-4 text-lg sm:text-xl max-w-xl text-slate-300"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Instantly generate content, review resumes, and create AI images — all in one place.
        </motion.p>

        <motion.div
          className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <button
            onClick={() => navigate('/ai')}
            className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-indigo-700 hover:to-purple-700 text-white px-6 py-3 rounded-full font-semibold shadow-xl transition duration-300"
          >
            Start Creating Now
          </button>
          <button className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition duration-300">
            Watch Demo
          </button>
        </motion.div>

        
        <motion.div
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl px-4 w-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.9 }}
        >
        
          <div className="backdrop-blur-md bg-white/10 border border-white/10 p-6 rounded-xl shadow-md text-left hover:scale-105 transition">
            <MdContentPasteSearch className="text-3xl text-purple-300 mb-2" />
            <h3 className="text-lg font-bold mb-1">Resume Analyzer</h3>
            <p className="text-sm text-slate-300">Upload your resume and get instant AI-driven feedback.</p>
          </div>

         
          <div className="backdrop-blur-md bg-white/10 border border-white/10 p-6 rounded-xl shadow-md text-left hover:scale-105 transition">
            <MdImage className="text-3xl text-sky-300 mb-2" />
            <h3 className="text-lg font-bold mb-1">AI Image Generator</h3>
            <p className="text-sm text-slate-300">Transform your thoughts into stunning visuals in seconds.</p>
          </div>

         
          <div className="backdrop-blur-md bg-white/10 border border-white/10 p-6 rounded-xl shadow-md text-left hover:scale-105 transition">
            <MdOutlineSmartToy className="text-3xl text-pink-300 mb-2" />
            <h3 className="text-lg font-bold mb-1">Smart Writer</h3>
            <p className="text-sm text-slate-300">Generate blogs, ad copy, and more with a single click.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}


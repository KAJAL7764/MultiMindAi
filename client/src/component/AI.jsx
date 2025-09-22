
import React from 'react';
import { AiToolsData } from '../assets/assets.js';
import { useNavigate } from 'react-router-dom';
import { useUser } from '@clerk/clerk-react';

export default function AI() {
  const navigate = useNavigate();
  const { user } = useUser();

  return (
    <div className='min-h-screen bg-gradient-to-b from-black via-[#0e1231] to-[#30135f]'>
      <div className='px-4 sm:px-20 lg:px-32 py-20'>
        <h1 className='text-4xl sm:text-5xl font-bold text-center text-white'>MultiMind AI Tools</h1>
        <p className='text-sm sm:text-base text-white text-center mt-4 max-w-2xl mx-auto'>
          MultiMind AI Tools is a platform that provides a range of AI tools to help you with your work.
        </p>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
  {AiToolsData.map((tool, index) => (
    <div
      className="cursor-pointer rounded-2xl shadow-xl p-6 sm:p-8 bg-white/5 hover:scale-105 transition-transform duration-300"
      key={index}
      onClick={() => user && navigate(tool.path)}
    >
      
        <tool.Icon className="w-18 h-14 mb-7 text-white bg-white/10 p-2 rounded-xl "  style={{background: `linear-gradient(to bottom, ${tool.bg.from}, ${tool.bg.to})`}}/>
      
      <h2 className="text-white text-2xl font-semibold mb-2">{tool.title}</h2>
      <p className="text-white text-sm">{tool.description}</p>
    </div>
  ))}
</div>     
        </div>
      </div>
   
  );
}

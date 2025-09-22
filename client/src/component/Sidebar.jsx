import { Protect, useClerk, useUser } from '@clerk/clerk-react';
import { Eraser, FileText, Hash, House, Scissors, SquarePen, User, Image, LogOut } from 'lucide-react';

import React from 'react';
import { NavLink } from 'react-router-dom';


const navItems = [
    {to: '/ai', label: 'Dashboard', Icon: House},
    {to: '/ai/write-article', label: 'Write Article', Icon: SquarePen},
    {to: '/ai/blog-title', label: 'Blog Title', Icon: Hash},
    {to: '/ai/generate-images', label: 'Generate Image', Icon: Image},
    {to: '/ai/remove-bg', label: 'Remove Background', Icon:Eraser},
    {to: '/ai/remove-objects', label: 'Remove Object', Icon:Scissors},
      {to: '/ai/review-resume', label: 'Review Resume', Icon:FileText},
        {to: '/ai/community', label: 'Community', Icon:User},
]

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const { user } = useUser();
  const { signOut, openUserProfile } = useClerk();

  if (!user) {
    return null; 
  }

  return (
    <div
      className={`w-60 bg-gradient-to-b from-black via-[#0e1231] to-[#30135f]  border-r border-gray-200 flex flex-col justify-between items-center max-sm:absolute top-14 bottom-0 ${
        sidebarOpen ? 'translate-x-0' : 'max-sm:-translate-x-full'
      } transition-all duration-300 ease-in-out`}
    >
      <div className="w-full my-7">
        <img src={user.imageUrl} alt="User Avatar" className="w-14 rounded-full  mx-auto" />
        <h1 className="text-center text-white  text-gray-800 font-semibold mt-2">{user.fullName}</h1>


        <div>
            {navItems.map(({to, label, Icon}) => (
                <NavLink to={to} key={to} end={to==='/ai'} onClick={() => setSidebarOpen(false)} className={({ isActive }) => `px-6 py-3 text-white flex items-center gap-4 rounded ${isActive ? 'bg-gray-500' : ''}`}>

                {({ isActive }) => (
                    <>
                        <Icon className={`w-5 h-5 mr-2 ${isActive ? 'text-gray-200' : ''}`} />
                          {label}
                    </>
                )}
                   
                  
                </NavLink>
            ))}
        </div>

       
       
      </div>

      <div className="mb-6 border-t border-gray-200 pt-4  px-7 flex items-center">
      <div onClick={openUserProfile} className='flex gap-2 items-center justify-between'>
      <img src={user.imageUrl} alt="" className="w-10 h-10 rounded-full" />
      <div className="text-white text-large">{user.fullName}
      <p className='text-gray-400 text-medium'>
            <Protect plan='premium' fallback="Free" > Premium
      </Protect>
      </p>
      </div>
     </div>
           <LogOut onClick={signOut} className="text-medium text-red-500 w-6 mx-15 cursor-pointer transition hover:underline" />
      </div>
    </div>
  );
}

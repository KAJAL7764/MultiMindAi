import React from 'react';
import { Outlet } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { MenuIcon, X } from 'lucide-react';
import Sidebar from '../component/Sidebar';
import { SignIn, useUser } from '@clerk/clerk-react';

export default function Layout() {

const navigate = useNavigate();
const [sidebarOpen, setSidebarOpen] = React.useState(false);
const { user } = useUser();



  return user ? (
    <div>
      <div className="flex flex-col items-start justify-start h-screen bg-gradient-to-b from-black via-[#0e1231] to-[#30135f]">
      <nav className="w-full px-8 min-h-14 flex items-center justify-between border-b border-gray-500">
        <i className="fas fa-robot fa-2x cursor-pointer text-gray-200" onClick={() => navigate('/')}/> 

{
  sidebarOpen ? <X className="h-6 w-6 text-white sm:hidden" onClick={() => setSidebarOpen(false)} />
  : <MenuIcon className="h-6 w-6 text-white sm:hidden" onClick={() => setSidebarOpen(true)} />
}

      </nav>
<div className="flex w-full flex-1 h[calc(100vh-56px)]">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <div className="flex-1 bg-gradient-to-b from-black via-[#0e1231] to-[#30135f] text-gray-200 p-4">
          <Outlet />
        </div>
</div>
        

      </div>

    </div>

  ): 
  <div className="flex items-center justify-center h-screen bg-gradient-to-b from-black via-[#0e1231] to-[#30135f]">
    <SignIn />
  </div>
}

import React from 'react'
import { useState, useEffect } from 'react';
import { dummyCreationData } from '../assets/assets'
import { Gem, Sparkles } from 'lucide-react';
import { Protect } from "@clerk/clerk-react";
import CreationItem from '../component/CreationItem'; 

export default function Dashboard() {

  const [creationMode, setCreationMode] = useState([]);

  const getDashboardData = () => {
  setCreationMode(dummyCreationData ); 
  }


  useEffect(() => {
    getDashboardData();
  }, []);

return (
  <div className="h-full overflow-y-auto p-6">
    <div className="flex flex-wrap gap-4">

      {/*Total Creations Card */}
      <div className="flex justify-between items-center w-72 p-4 bg-white rounded-xl shadow border border-gray-200">
        <div className="flex flex-col">
          <p className="text-sm text-gray-600">Total Creations:</p>
          <h2 className="text-lg font-semibold text-gray-800">
            {creationMode.length}
          </h2>
        </div>

        {/* Gradient Icon Box */}
        <div className="w-10 h-10 rounded-lg bg-gradient-to-b from-black via-[#0e1231] to-[#30135f] flex justify-center items-center">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
      </div>



{/* Active Plan Card */}
<div className="flex justify-between items-center w-72 p-4 bg-white rounded-xl shadow border border-gray-200">
  <div className="flex flex-col">
    <p className="text-sm text-gray-600">Active Plan:</p>
    <h2 className="text-lg font-semibold text-gray-800">
      <Protect plan="Premium" fallback="Free">Premium</Protect>
    </h2>
  </div>

  {/* Gradient Icon Box */}
  <div className="w-10 h-10 rounded-lg bg-gradient-to-b from-black via-[#0e1231] to-[#30135f] flex justify-center items-center shadow-md">
    <Gem className="w-5 h-5 text-white" />
  </div>
</div>
    </div>


    <div className="space-y-3">
      <p className='mt-5 mb-4'>Recent Creations:</p>
      
      {creationMode.map((item) => (
        <CreationItem key={item.id} item={item} />
      ))}
    </div>
  </div>
);

}

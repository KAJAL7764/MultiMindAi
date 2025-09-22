
import React from 'react';
import { PricingTable } from '@clerk/clerk-react';

export default function Plan() {
  return (
    <section className="bg-gradient-to-b from-black via-[#0e1231] to-[#30135f] py-16 px-4">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-white text-4xl sm:text-5xl font-bold mb-4">Choose Your Plan</h1>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-12">
          Select the plan that best suits your needs
        </p>

        <div className="rounded-xl bg-white/5 backdrop-blur-md p-4 sm:p-6 md:p-8 shadow-2xl">
          <PricingTable />
        </div>
      </div>
    </section>
  );
}

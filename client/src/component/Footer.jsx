import React from 'react'

export default function Footer() {
  return (
  <footer className="px-6 md:px-16 lg:px-24 xl:px-32 pt-8 w-full text-gray-200 bg-gradient-to-b from-black via-[#0e1231] to-[#30135f] py-16 px-4">
    <div className="flex flex-col md:flex-row justify-between w-full gap-10 border-b border-gray-500/30 pb-6">
        <div className="md:max-w-96">
          <i className="fas fa-robot fa-2x text-white" /> MultiMindAI
            <p className="mt-6 text-sm">
            MultiMindAI is a cutting-edge AI platform designed to enhance productivity and creativity. Our mission is to empower individuals and businesses with advanced AI tools that simplify complex tasks and foster innovation.
            </p>
            <p className="mt-2 text-sm">
            Join us on our journey to revolutionize the way we interact with technology and unlock new possibilities.
            </p>
        </div>
        <div className="flex-1 flex items-start md:justify-end gap-20">
            <div>
                <h2 className="font-semibold mb-5 text-gray-200">Company</h2>
                <ul className="text-sm space-y-2">
                    <li><a href="#">Home</a></li>
                    <li><a href="#">About us</a></li>
                    <li><a href="#">Contact us</a></li>
                    <li><a href="#">Privacy policy</a></li>
                </ul>
            </div>
            <div>
                <h2 className="font-semibold text-gray-200 mb-5">Subscribe to our newsletter</h2>
                <div className="text-sm space-y-2">
                    <p>The latest news, articles, and resources, sent to your inbox weekly.</p>
                    <div className="flex items-center gap-2 pt-4">
                        <input className="border border-white-500/30 placeholder-gray-400 focus:ring-2 ring-indigo-600 outline-none w-full max-w-64 h-9 rounded px-2" type="email" placeholder="Enter your email"/>
                        <button className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-indigo-700 hover:to-purple-700 text-white w-27 h-9 rounded">Subscribe</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <p className="pt-4 text-center text-xs md:text-sm pb-5">
        Copyright 2025 © <a href="https://prebuiltui.com">MultiMindAI</a>. All Right Reserved.
    </p>
</footer>
  )
}

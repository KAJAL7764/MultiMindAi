import React from 'react'
import { useState } from 'react';
import { Image, Hash } from 'lucide-react';

export default function GenerateImages() {


const imageStyle = [
  "Realistic",
  "Studio Ghibli",
  "Cyberpunk",
  "Pixel Art",
  "Minimalist",
  "Watercolor",
  "Anime",
  "Oil Painting",
  "Isometric",
  "Cartoon",
  "Photorealistic",
  "Fantasy",
  "Low Poly",
  "Line Art",
  "Synthwave",
  "Steampunk",
  "Surrealism",
  "Noir",
  "Pop Art",
  "Cinematic",
  "3D Render"
];

  const [selectedStyle, setSelectedStyle] = useState('Realistic');
  const [input, setInput] = useState("");
  const [publish, setPublish] = useState(false);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    // console.log("Article submitted:", { input, selectedStyle });
  };




  return (
    <div>
         <div className="min-h-screen bg-gradient-to-b from-black via-[#0e1231] to-[#30135f] p-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column */}
        <form
          onSubmit={onSubmitHandler}
          className="p-6 bg-white/5 rounded-lg border border-gray-200"
        >
          <h1 className="text-3xl font-bold text-white mb-6 flex items-center">
            AI Image Generator
          </h1>

          {/* Topic Input */}
          <label className="text-sm font-medium text-gray-200 mb-1 block">
           Keyword
          </label>
          <textarea
            onChange={(e) => setInput(e.target.value)}
            value={input} rows={4}

            placeholder="Enter your topic..."
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition" required
          />

           <p className="text-sm text-gray-400 mt-2">
             This will be used as the basis for your image generation.
           </p>

          {/* Style Select */}
          <label className="text-sm font-medium text-gray-200 mb-2 mt-6 block">
            <p>Style</p>
          </label>
          <select
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/20 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition"
            value={selectedStyle}
            onChange={(e) => setSelectedStyle(e.target.value)}
            required
          >
            {imageStyle.map((option) => (
              <option className="text-black" key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <br />

          <div className="my-6 flex items-center gap-3">
            <label htmlFor="" className='relative cursor-pointer'>
              <input type="checkbox" onChange={(e) => setPublish(e.target.value)} checked={publish} className='sr-only peer' />
              <div className="w-10 h-6 bg-gray-200 rounded-full shadow-inner"></div>
    <div className="dot absolute w-4 h-4 bg-white rounded-full shadow -left-1 -top-1 transition"></div>
  </label>
            <p className="text-sm text-gray-300">Publish this image publicly</p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="flex items-center justify-center gap-2 w-full mt-8 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          >
            <Image className="w-5 h-5 text-white" />
            Generate Image
          </button>
        </form>

        {/* Right Column */}
        <div className="p-6 bg-white/5 rounded-lg border border-gray-200 flex flex-col items-center justify-center text-center">
          {input ? (
            <>
              <h2 className="text-lg font-semibold text-white mb-4">
                Preview: {input}
              </h2>
              <p className="text-gray-300">
                This will be published under the{" "}
                <span className="font-bold text-blue-400">
                  {selectedStyle}
                </span>{" "}
                style.
              </p>
            </>
          ) : (
            <div className="flex flex-col items-center gap-4 text-gray-300">
              <Image className="w-8 h-8 text-white" />
              <p>Enter a topic to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
    </div>
  )
}

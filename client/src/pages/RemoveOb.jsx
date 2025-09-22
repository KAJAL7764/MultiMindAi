

import { Scissors } from 'lucide-react';
import React, { useState } from 'react';

export default function RemoveObject() {
  const [input, setInput] = useState(null);
  const [objectName, setObjectName] = useState("");

  const onSubmitHandler = (e) => {
    e.preventDefault();
    console.log("File:", input);
    console.log("Object to remove:", objectName);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-[#0e1231] to-[#30135f] p-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Column */}
        <form
          onSubmit={onSubmitHandler}
          className="p-6 bg-white/5 rounded-lg border border-gray-200"
        >
          <h1 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
            <Scissors className="w-6 h-6 text-white" />
            Remove Object
          </h1>

          <p className="text-sm text-gray-400 mb-4">
            Upload an image and describe the object you want to remove
          </p>

          {/* File Input */}
          <label className="text-sm font-medium text-gray-200 mb-1 block">
            Upload Image
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setInput(e.target.files[0])}
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition"
            required
          />

          {/* Textarea for object name */}
          <label className="text-sm font-medium text-gray-200 mt-4 mb-1 block">
            Describe object name to remove
          </label>
          <textarea
            placeholder="e.g., watch or spoon, only single object name"
            value={objectName}
            onChange={(e) => setObjectName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition resize-none"
            rows="3"
            required
          />

          <p className="text-sm text-gray-400 mt-2">
            Supports JPG, PNG, and other image formats
          </p>

          {/* Submit Button */}
          <button
            type="submit"
            className="flex items-center justify-center gap-2 w-full mt-8 px-4 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-red-500/50"
          >
            <Scissors className="w-5 h-5 text-white" />
            Remove Object
          </button>
        </form>

        {/* Right Column */}
        <div className="p-6 bg-white/5 rounded-lg border border-gray-200 flex flex-col items-center justify-center text-center">
          {input ? (
            <>
              <h2 className="text-lg font-semibold text-white mb-4">Preview</h2>
              <img
                src={URL.createObjectURL(input)}
                alt="Preview"
                className="rounded-lg max-h-80 object-contain"
              />
            </>
          ) : (
            <div className="flex flex-col items-center gap-4 text-gray-300">
              <Scissors className="w-8 h-8 text-white" />
              <p>Upload an image to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


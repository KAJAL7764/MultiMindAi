import React, { useState } from "react";
import { Edit, Hash } from "lucide-react";

export default function BlogTitle() {
  const blogCategories = [
    "General",
    "Technology",
    "Health",
    "Lifestyle",
    "Education",
    "Business",
    "Finance",
    "Food",
    "Travel",
  ];

  const [selectedCategory, setSelectedCategory] = useState(blogCategories[0]);
  const [input, setInput] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    // console.log("Article submitted:", { input, selectedCategory });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-[#0e1231] to-[#30135f] p-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column */}
        <form
          onSubmit={onSubmitHandler}
          className="p-6 bg-white/5 rounded-lg border border-gray-200"
        >
          <h1 className="text-3xl font-bold text-white mb-6 flex items-center">
            ✍ Write Your Blog
          </h1>

          {/* Topic Input */}
          <label className="text-sm font-medium text-gray-200 mb-1 block">
           Keyword
          </label>
          <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            type="text"
            placeholder="Enter your topic..."
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition"
            required
          />

          {/* Category Select */}
          <label className="text-sm font-medium text-gray-200 mb-2 mt-6 block">
            <p>Category</p>
          </label>
          <select
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/20 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            required
          >
            {blogCategories.map((option) => (
              <option className="text-black" key={option} value={option}>
                {option}
              </option>
            ))}
          </select>

          {/* Submit Button */}
          <button
            type="submit"
            className="flex items-center justify-center gap-2 w-full mt-8 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          >
            <Hash className="w-5 h-5 text-white" />
            Generate Title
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
                  {selectedCategory}
                </span>{" "}
                category.
              </p>
            </>
          ) : (
            <div className="flex flex-col items-center gap-4 text-gray-300">
              <Hash className="w-8 h-8 text-white" />
              <p>Enter a topic to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import { Edit } from "lucide-react";
import React, { useState } from "react";

export default function WriteArticle() {
  const articleLength = [
    { length: 800, text: "short (500-800 words)" },
    { length: 1600, text: "medium (800-1600 words)" },
    { length: 2400, text: "long (1600+ words)" },
  ];

  const [selectedLength, setSelectedLength] = useState(articleLength[0]);
  const [input, setInput] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    console.log("Article submitted:", { input, selectedLength });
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
            ✍ Write Your Article
          </h1>

          {/* Topic Input */}
          <label className="text-sm font-medium text-gray-200 mb-1 block">
            Article Topics
          </label>
          <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            type="text"
            placeholder="Enter your topic..."
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition"
            required
          />

          {/* Article Length */}
          <label className="text-sm font-medium text-gray-200 mb-2 mt-6 block">
            Article Length
          </label>
          <select
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/20 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition"
            value={selectedLength.length}
            onChange={(e) =>
              setSelectedLength(
                articleLength.find(
                  (option) => option.length === parseInt(e.target.value)
                )
              )
            }
            required
          >
            {articleLength.map((option) => (
              <option
                className="text-black"
                key={option.length}
                value={option.length}
              >
                {option.text}
              </option>
            ))}
          </select>

          {/* Submit Button */}
          <button
            type="submit"
            className="flex items-center justify-center gap-2 w-full mt-8 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          >
            <Edit className="w-5 h-5 text-white" />
            Generate Article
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
                Your article will be around{" "}
                <span className="font-bold text-blue-400">
                  {selectedLength.text}
                </span>{" "}
                in length.
              </p>
            </>
          ) : (
            <div className="flex flex-col items-center gap-4 text-gray-300">
              <Edit className="w-8 h-8 text-white" />
              <p>Enter a topic to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

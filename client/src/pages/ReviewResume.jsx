
import React, { useState } from "react";
import { FileText } from "lucide-react";

export default function ReviewResume() {
  const [resumeFile, setResumeFile] = useState(null);
  const [extraNotes, setExtraNotes] = useState("");

  const onSubmitHandler = (e) => {
    e.preventDefault();
    // Handle resume review logic here
    console.log("Uploaded file:", resumeFile);
    console.log("Extra notes:", extraNotes);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-[#0e1231] to-[#30135f] p-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Column - Upload Form */}
        <form
          onSubmit={onSubmitHandler}
          className="p-6 bg-white/5 rounded-lg border border-white/10 backdrop-blur-md"
        >
          {/* Title */}
          <h1 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
            <FileText className="w-6 h-6 text-white" />
            Resume Review
          </h1>

          <p className="text-sm text-gray-400 mb-4">
            Upload your resume to receive feedback and suggestions for improvement.
          </p>

          {/* File Input */}
          <label className="text-sm font-medium text-gray-200 mb-1 block">
            Upload Resume (PDF only)
          </label>
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => setResumeFile(e.target.files[0])}
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/20 text-white placeholder-gray-400 
                       focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition"
            required
          />

          {/* Notes / Additional Info */}
          <label className="text-sm font-medium text-gray-200 mt-4 mb-1 block">
            Additional Notes (optional)
          </label>
          <textarea
            placeholder="Add specific feedback requests, e.g., focus on design, ATS optimization, etc."
            value={extraNotes}
            onChange={(e) => setExtraNotes(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/20 text-white placeholder-gray-400 
                       focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition resize-none"
            rows="3"
          />

          <p className="text-sm text-gray-400 mt-2">
            Only PDF format is supported.
          </p>

          {/* Submit Button */}
          <button
            type="submit"
            className="flex items-center justify-center gap-2 w-full mt-8 px-4 py-3 bg-blue-600 hover:bg-blue-700 
                       text-white font-semibold rounded-lg transition duration-200 
                       focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          >
            <FileText className="w-5 h-5 text-white" />
            Review Resume
          </button>
        </form>

        {/* Right Column - Preview */}
        <div className="p-6 bg-white/5 rounded-lg border border-white/10 flex flex-col items-center justify-center text-center">
          {resumeFile ? (
            <>
              <h2 className="text-lg font-semibold text-white mb-4">Uploaded Resume</h2>
              <p className="text-sm text-gray-400 mb-2">{resumeFile.name}</p>
              <embed
                src={URL.createObjectURL(resumeFile)}
                type="application/pdf"
                className="rounded-lg w-full h-80 border border-white/20"
              />
            </>
          ) : (
            <div className="flex flex-col items-center gap-4 text-gray-300">
              <FileText className="w-8 h-8 text-white" />
              <p>Upload your resume to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

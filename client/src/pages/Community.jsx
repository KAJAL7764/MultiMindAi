

import React, { useState, useEffect } from "react";
import { Heart } from "lucide-react";
import { useUser } from "@clerk/clerk-react";
import { dummyPublishedCreationData } from "../assets/assets";

export default function Community() {
  const [creations, setCreations] = useState([]);
  const { user } = useUser();

  const fetchCreations = () => {
    setCreations(dummyPublishedCreationData);
  };

  useEffect(() => {
    if (user) {
      fetchCreations();
    }
  }, [user]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-[#0e1231] to-[#30135f] p-6">
      <h1 className="text-3xl font-bold text-white mb-8">Community Creations</h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        {creations.map((creation, index) => (
          <div
            key={index}
            className="relative group p-4 bg-white/5 rounded-lg border border-white/10 overflow-hidden"
          >
            {/* Image */}
            <img
              src={creation.content}
              alt={creation.prompt}
              className="w-full h-auto rounded-lg object-cover"
            />

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
              <p className="text-sm text-white mb-3">{creation.prompt}</p>
              <div className="flex items-center gap-2">
                <p className="text-xs text-gray-300">{creation.likes.length} Likes</p>
                <Heart
                  className={`w-5 h-5 cursor-pointer ${
                    creation.likes.includes(user?.id)
                      ? "fill-red-500 text-red-500"
                      : "text-gray-300"
                  }`}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


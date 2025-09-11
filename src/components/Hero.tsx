import React from "react";

export const Hero: React.FC = () => {
  return (
    <section className="bg-white pt-28 px-6 w-full">
      <div className="w-full text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
          The most realistic voice AI platform
        </h1>

        <p className="text-xl text-gray-600 mb-10 leading-relaxed">
          AI voice models and products powering millions of developers,
          creators, and enterprises. From low-latency conversational agents to
          the leading AI voice generator for voiceovers and audiobooks.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <button className="bg-black text-white font-semibold px-8 py-3 rounded-full hover:bg-gray-800 transition-colors">
            SIGN UP
          </button>
          <button className="bg-gray-100 text-black font-semibold px-8 py-3 rounded-full hover:bg-gray-200 transition-colors">
            CONTACT SALES
          </button>
        </div>
      </div>
    </section>
  );
};

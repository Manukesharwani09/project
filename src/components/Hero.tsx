import React from "react";

export const Hero: React.FC = () => {
  return (
    <section className="bg-white pt-24 md:pt-32 px-4 w-full">
      <div className="w-full flex flex-col items-center justify-center text-center">
        <p className="text-lg md:text-xl text-black font-normal mb-6 max-w-2xl mx-auto leading-snug mt-2 md:mt-4">
          AI voice models and products powering millions of developers, creators, and enterprises. From low-latency conversational agents to the leading AI voice generator for voiceovers and audiobooks.
        </p>
        <h1 className="text-[2.5rem] md:text-[3rem] lg:text-[3.5rem] font-waldenburg font-normal text-black mb-8 leading-[1.1]">
          The most realistic voice AI platform
        </h1>
        <div className="flex flex-wrap gap-4 justify-center items-center mt-2 mb-2">
          <a href="#" className="inline-flex items-center justify-center whitespace-nowrap rounded-full px-8 py-3 font-semibold text-white bg-black hover:bg-gray-900 transition-colors text-base md:text-lg shadow-none">
            SIGN UP
          </a>
          <a href="#" className="inline-flex items-center justify-center whitespace-nowrap rounded-full px-8 py-3 font-semibold text-black bg-[#F2F2F2] hover:bg-gray-200 transition-colors text-base md:text-lg shadow-none">
            CONTACT SALES
          </a>
        </div>
      </div>
    </section>
  );
};

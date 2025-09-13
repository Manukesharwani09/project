import React, { useState } from "react";
import {
  MessageSquare,
  Bot,
  Music,
  FileText,
  Globe,
  Mic,
  BookOpen,
} from "lucide-react";
import { ChevronRight } from "lucide-react";
import { ChevronLeft } from "lucide-react";

import { DemoArea } from "./DemoArea"; // ✅ Import your demoArea component

interface TabItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

const tabs: TabItem[] = [
  { id: "text-to-speech", label: "TEXT TO SPEECH", icon: <MessageSquare className="w-4 h-4" /> },
  { id: "agents", label: "AGENTS", icon: <Bot className="w-4 h-4" /> },
  { id: "music", label: "MUSIC", icon: <Music className="w-4 h-4" /> },
  { id: "speech-to-text", label: "SPEECH TO TEXT", icon: <FileText className="w-4 h-4" /> },
  { id: "dubbing", label: "DUBBING", icon: <Globe className="w-4 h-4" /> },
  { id: "voice-cloning", label: "VOICE CLONING", icon: <Mic className="w-4 h-4" /> },
  { id: "elevenreader", label: "ELEVENREADER", icon: <BookOpen className="w-4 h-4" /> },
];

export const FeatureTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState("text-to-speech"); // ✅ default = text-to-speech


  // Ref for scrollable tab row
  const tabRowRef = React.useRef<HTMLDivElement>(null);

  // Scroll right handler
  const handleScrollRight = () => {
    if (tabRowRef.current) {
      tabRowRef.current.scrollBy({ left: 200, behavior: 'smooth' });
    }
  };
  // Scroll left handler
  const handleScrollLeft = () => {
    if (tabRowRef.current) {
      tabRowRef.current.scrollBy({ left: -200, behavior: 'smooth' });
    }
  };

  return (
  <section className="bg-gray-50 py-6 px-2 sm:px-4 md:px-6 overflow-x-hidden">
      <div className="w-full max-w-6xl mx-auto">
        {/* Tabs */}
  <div className="relative mb-6">
          {/* Floating scroll left button */}
          <button
            type="button"
            aria-label="Scroll left"
            onClick={handleScrollLeft}
            className="absolute top-1/2 left-0 -translate-y-1/2 z-20 flex items-center justify-center rounded-full border shadow bg-white w-10 h-10 transition hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
            style={{ boxShadow: '0 2px 12px 0 rgba(0,0,0,0.10)' }}
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>
          <div
            ref={tabRowRef}
            className="scrollbar-hide flex gap-3 overflow-x-auto px-2 whitespace-nowrap w-full max-w-full"
            style={{ WebkitOverflowScrolling: 'touch', minWidth: 0 }}
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full border transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/30 whitespace-nowrap uppercase tracking-wide text-base
                  ${
                    activeTab === tab.id
                      ? "bg-[#F2F2F2] text-black border-transparent font-bold text-lg"
                      : "bg-white text-black/50 border-gray-200 font-semibold hover:bg-white hover:text-black hover:border-black"
                  }
                `}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
          {/* Floating scroll right button */}
          <button
            type="button"
            aria-label="Scroll right"
            onClick={handleScrollRight}
            className="absolute top-1/2 right-0 -translate-y-1/2 z-20 flex items-center justify-center rounded-full border shadow bg-white w-10 h-10 transition hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
            style={{ boxShadow: '0 2px 12px 0 rgba(0,0,0,0.10)' }}
          >
            <ChevronRight className="w-6 h-6 text-gray-700" />
          </button>
        </div>

  {/* Content */}
        <div className="bg-white rounded-xl shadow-md p-6 min-h-[400px]">
          {activeTab === "text-to-speech" && <DemoArea />}  {/* ✅ Show demoArea here */}
          {activeTab !== "text-to-speech" && (
            <div className="flex items-center justify-center h-full text-gray-400">
              Content not available yet.
            </div>
          )}
        </div>

      {/* Hide scrollbar utility */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
      </div>
    </section>
  );
};

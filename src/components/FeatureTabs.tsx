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

  return (
    <section className="bg-gray-50 py-8 px-6 ">
      <div className="max-w-6xl mx-auto">
        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-900 hover:bg-white/50"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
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
      </div>
    </section>
  );
};

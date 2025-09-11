import React, { useState } from "react";
import { Play, Download, ChevronDown } from "lucide-react";

interface HighlightSpan {
  text: string;
  color: "purple" | "orange" | "teal" | "normal";
}

interface Language {
  code: string;
  name: string;
  flag: string;
}

const languages: Language[] = [
  { code: "en", name: "ENGLISH", flag: "https://cdn.jsdelivr.net/npm/circle-flags@1/flags/us.svg" },
  { code: "af", name: "AFRIKAANS", flag: "https://cdn.jsdelivr.net/npm/circle-flags@1/flags/za.svg" },
  { code: "ar", name: "ARABIC", flag: "https://cdn.jsdelivr.net/npm/circle-flags@1/flags/sa.svg" },
  { code: "hy", name: "ARMENIAN", flag: "https://cdn.jsdelivr.net/npm/circle-flags@1/flags/am.svg" },
  { code: "as", name: "ASSAMESE", flag: "https://cdn.jsdelivr.net/npm/circle-flags@1/flags/in.svg" },
  { code: "az", name: "AZERBAIJANI", flag: "https://cdn.jsdelivr.net/npm/circle-flags@1/flags/az.svg" },
];

const demoText: HighlightSpan[] = [
  { text: "In the ancient land of Eldoria, where skies shimmered and forests, whispered secrets to the wind, lived a dragon named Zephyros. ", color: "normal" },
  { text: "[sarcastically]", color: "purple" },
  { text: " Not the \"burn it all down\" kind... ", color: "normal" },
  { text: "[giggles]", color: "orange" },
  { text: " but he was gentle, wise, with eyes like old stars. ", color: "normal" },
  { text: "[whispers]", color: "teal" },
  { text: " Even the birds fell silent when he passed.", color: "normal" },
];

const voiceTags = [
  { name: "Samara", description: "Narrate a story" },
  { name: "2 speakers", description: "Create a dialogue", icon: "👥" },
  { name: "Announcer", description: "Voiceover a game" },
  { name: "Sergeant", description: "Play a drill sergeant", icon: "🎖️" },
  { name: "Spuds", description: "Recount an old story" },
  { name: "Jessica", description: "Provide customer support", icon: "🎧" },
];

export const DemoArea: React.FC = () => {
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);

  const getHighlightColor = (color: string) => {
    switch (color) {
      case "purple":
        return "bg-purple-100 text-purple-800";
      case "orange":
        return "bg-orange-100 text-orange-800";
      case "teal":
        return "bg-teal-100 text-teal-800";
      default:
        return "";
    }
  };

  return (
    <section className="bg-white py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gray-50 rounded-2xl p-8 shadow-sm">
          {/* Demo Text */}
          <div className="bg-white rounded-xl p-6 mb-6 shadow-sm border">
            <p className="text-lg leading-relaxed text-gray-800">
              {demoText.map((span, index) => (
                <span
                  key={index}
                  className={
                    span.color !== "normal"
                      ? `${getHighlightColor(span.color)} px-1 py-0.5 rounded`
                      : ""
                  }
                >
                  {span.text}
                </span>
              ))}
            </p>
          </div>

          {/* Voice Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {voiceTags.map((tag, index) => (
              <div
                key={index}
                className="flex items-center space-x-2 bg-white rounded-full px-4 py-2 shadow-sm border"
              >
                <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700">
                  {tag.name}
                </span>
                <span className="text-xs text-gray-500">{tag.description}</span>
                {tag.icon && <span className="text-sm">{tag.icon}</span>}
              </div>
            ))}
          </div>

          {/* Language Selector + Play/Download */}
          <div className="flex items-center justify-between">
            {/* Language Dropdown */}
            <div className="relative">
              <button
                onClick={() =>
                  setIsLanguageDropdownOpen(!isLanguageDropdownOpen)
                }
                className="flex items-center space-x-2 bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <img
                  src={selectedLanguage.flag}
                  alt={selectedLanguage.name}
                  className="w-5 h-5 rounded-full"
                />
                <span>{selectedLanguage.name}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    isLanguageDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isLanguageDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-64 overflow-y-auto">
                  {languages.map((language) => (
                    <button
                      key={language.code}
                      onClick={() => {
                        setSelectedLanguage(language);
                        setIsLanguageDropdownOpen(false);
                      }}
                      className="flex items-center space-x-3 w-full px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors first:rounded-t-lg last:rounded-b-lg"
                    >
                      <img
                        src={language.flag}
                        alt={language.name}
                        className="w-5 h-5 rounded-full"
                      />
                      <span className="font-medium">{language.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Play + Download */}
            <div className="flex items-center space-x-3">
              <button className="flex items-center justify-center w-12 h-12 bg-black text-white rounded-full hover:bg-gray-800 transition-colors">
                <Play className="w-5 h-5 ml-1" fill="currentColor" />
              </button>
              <button className="flex items-center justify-center w-10 h-10 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

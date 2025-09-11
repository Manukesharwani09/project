import React from "react";
import { X } from "lucide-react";

interface CreativePlatformDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  mobile?: boolean; // ✅ Added for mobile view
}

export const CreativePlatformDropdown: React.FC<CreativePlatformDropdownProps> = ({
  isOpen,
  onClose,
  mobile = false,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className={`${
        mobile
          ? "fixed inset-0 bg-white z-50 overflow-y-auto p-6" // Fullscreen for mobile
          : "absolute top-full left-0 mt-2 w-screen max-w-4xl bg-white border border-gray-200 rounded-lg shadow-lg z-50"
      }`}
    >
      {/* Mobile header */}
      {mobile && (
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold">Creative Platform</h2>
          <button onClick={onClose}>
            <X className="w-6 h-6" />
          </button>
        </div>
      )}

      <div className={mobile ? "" : "p-8"}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Research Column */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
              RESEARCH
            </h3>

            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Text to Speech</h4>
                <p className="text-sm text-gray-600">Generate human-like AI Voice</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Voice Design</h4>
                <p className="text-sm text-gray-600">Generate a custom voice</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Speech to Text</h4>
                <p className="text-sm text-gray-600">Transcribe audio and video</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Voice Isolator</h4>
                <p className="text-sm text-gray-600">Extract crystal-clear speech</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Voice Changer</h4>
                <p className="text-sm text-gray-600">Deliver your audio in any voice</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Sound Effects</h4>
                <p className="text-sm text-gray-600">Generate any sound</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Voice Cloning</h4>
                <p className="text-sm text-gray-600">Create a replica of your voice</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Music</h4>
                <p className="text-sm text-gray-600">Convert an idea into a song</p>
              </div>
            </div>
          </div>

          {/* Products Column */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
              PRODUCTS
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Studio</h4>
                <p className="text-sm text-gray-600">Generate long-form audio</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Voice Library</h4>
                <p className="text-sm text-gray-600">Voices for any character</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Dubbing</h4>
                <p className="text-sm text-gray-600">Localize audio content</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">ElevenLabs Mobile App</h4>
                <p className="text-sm text-gray-600">Lifelike voiceovers wherever you go</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="flex items-center justify-between bg-gray-50 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">V3</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">MEET ELEVEN V3 (ALPHA)</h4>
                <p className="text-sm text-gray-600">
                  The most expressive Text to Speech model
                </p>
              </div>
            </div>
            <button className="text-gray-400 hover:text-gray-600">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

import React from "react";
import { X } from "lucide-react";

interface DevelopersDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  mobile?: boolean; // ✅ Added for mobile mode
}

export const DevelopersDropdown: React.FC<DevelopersDropdownProps> = ({
  isOpen,
  onClose,
  mobile = false,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className={`${
        mobile
          ? "fixed inset-0 bg-white z-50 overflow-y-auto p-6"
          : "absolute top-full left-0 mt-2 w-screen max-w-4xl bg-white border border-gray-200 rounded-lg shadow-lg z-50"
      }`}
    >
      {/* Mobile header */}
      {mobile && (
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold">Developers</h2>
          <button onClick={onClose}>
            <X className="w-6 h-6" />
          </button>
        </div>
      )}

      <div className={mobile ? "" : "p-8"}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Creative Platform Column */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
              CREATIVE PLATFORM
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Docs</h4>
                <p className="text-sm text-gray-600">
                  Learn how to integrate ElevenLabs
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  API Reference
                </h4>
                <p className="text-sm text-gray-600">
                  Get Started with ElevenLabs API
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">API Pricing</h4>
                <p className="text-sm text-gray-600">
                  Pricing Plans for the Audio Platform
                </p>
              </div>
            </div>
          </div>

          {/* Agents Platform Column */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
              AGENTS PLATFORM
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Docs</h4>
                <p className="text-sm text-gray-600">
                  Deploy Voice Agents in minutes
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  API Reference
                </h4>
                <p className="text-sm text-gray-600">
                  Get started with ElevenLabs API
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Pricing</h4>
                <p className="text-sm text-gray-600">
                  Pricing Plans for the Agents Platform
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

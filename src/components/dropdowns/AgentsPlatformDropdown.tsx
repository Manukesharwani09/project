import React from "react";
import { X } from "lucide-react";

interface AgentsPlatformDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  mobile?: boolean; // ✅ Added for mobile mode
}

export const AgentsPlatformDropdown: React.FC<AgentsPlatformDropdownProps> = ({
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
          : "absolute top-full left-0 mt-2 w-screen max-w-5xl bg-white border border-gray-200 rounded-lg shadow-lg z-50"
      }`}
    >
      {/* Mobile header */}
      {mobile && (
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold">Agents Platform</h2>
          <button onClick={onClose}>
            <X className="w-6 h-6" />
          </button>
        </div>
      )}

      <div className={mobile ? "" : "p-8"}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* General Column */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
              GENERAL
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Product Overview
                </h4>
                <p className="text-sm text-gray-600">
                  Discover ElevenLabs Agents
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Integrations
                </h4>
                <p className="text-sm text-gray-600">
                  Connect agents to telephony and tools
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Customer Stories
                </h4>
                <p className="text-sm text-gray-600">
                  Learn how customers benefit from AI agents
                </p>
              </div>
            </div>
          </div>

          {/* Industries Column */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
              INDUSTRIES
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Telecommunications
                </h4>
                <p className="text-sm text-gray-600">
                  Smarter conversations at scale
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Retail</h4>
                <p className="text-sm text-gray-600">
                  Increase sales and customer loyalty
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Financial Services
                </h4>
                <p className="text-sm text-gray-600">
                  Deliver secure, reliable service
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Technology
                </h4>
                <p className="text-sm text-gray-600">
                  Accelerate revenue with proactive agents
                </p>
              </div>
            </div>
          </div>

          {/* Use Cases Column */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
              USE CASES
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Customer Support
                </h4>
                <p className="text-sm text-gray-600">
                  Resolve inquiries with AI agents
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Lead Qualification
                </h4>
                <p className="text-sm text-gray-600">
                  Turn more leads into revenue
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  AI Receptionist
                </h4>
                <p className="text-sm text-gray-600">
                  Streamline business operations
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Outbound</h4>
                <p className="text-sm text-gray-600">
                  Scale outreach efficiently
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

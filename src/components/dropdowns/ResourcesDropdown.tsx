import React from "react";
import { X } from "lucide-react";

interface ResourcesDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  mobile?: boolean; // ✅ Added for mobile support
}

export const ResourcesDropdown: React.FC<ResourcesDropdownProps> = ({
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
      {/* Mobile Header */}
      {mobile && (
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold">Resources</h2>
          <button onClick={onClose}>
            <X className="w-6 h-6" />
          </button>
        </div>
      )}

      <div className={mobile ? "" : "p-8"}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Company Column */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
              COMPANY
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">About</h4>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Safety</h4>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Blog</h4>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Careers</h4>
              </div>
            </div>
          </div>

          {/* Initiatives Column */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
              INITIATIVES
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Impact Program
                </h4>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Voice Partnerships
                </h4>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Grants for Startups
                </h4>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  For Students
                </h4>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Affiliate Program
                </h4>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Commercial Partnerships
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

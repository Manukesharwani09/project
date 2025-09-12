import React, { useState } from "react";
import { X, ChevronRight } from "lucide-react";

// Import dropdowns
import { CreativePlatformDropdown } from "./dropdowns/CreativePlatformDropdown";
import { AgentsPlatformDropdown } from "./dropdowns/AgentsPlatformDropdown";
import { DevelopersDropdown } from "./dropdowns/DevelopersDropdown";
import { ResourcesDropdown } from "./dropdowns/ResourcesDropdown";

interface NavbarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isOpen, onClose }) => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleBack = () => setActiveMenu(null);

  return (
  <div className="fixed inset-0 bg-white z-50 flex flex-col px-8 py-8 overflow-y-auto">
      {/* Header with close button */}
  <div className="flex justify-between items-center mb-10">
        <span className="text-xl font-bold">ElevenLabs</span>
        <button onClick={onClose}>
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* If no active submenu → show main links */}
      {!activeMenu && (
        <div className="flex flex-col space-y-7 text-lg font-medium">
          <button
            className="flex justify-between items-center"
            onClick={() => setActiveMenu("creative")}
          >
          Creative Platform <ChevronRight size={18} />
          </button>
          <button
            className="flex justify-between items-center"
            onClick={() => setActiveMenu("agents")}
          >
          Agents Platform <ChevronRight size={18} />
          </button>
          <button
            className="flex justify-between items-center"
            onClick={() => setActiveMenu("developers")}
          >
            Developers <ChevronRight size={18} />
          </button>
          <button
            className="flex justify-between items-center"
            onClick={() => setActiveMenu("resources")}
          >
            Resources <ChevronRight size={18} />
          </button>
          <button className="flex justify-between items-center">
            Enterprise
          </button>
          <button className="flex justify-between items-center">
            Pricing
          </button>
        </div>
      )}

      {/* Submenu Screens */}
      {activeMenu === "creative" && (
        <CreativePlatformDropdown isOpen={true} onClose={handleBack} mobile />
      )}
      {activeMenu === "agents" && (
        <AgentsPlatformDropdown isOpen={true} onClose={handleBack} mobile />
      )}
      {activeMenu === "developers" && (
        <DevelopersDropdown isOpen={true} onClose={handleBack} mobile />
      )}
      {activeMenu === "resources" && (
        <ResourcesDropdown isOpen={true} onClose={handleBack} mobile />
      )}

      {/* Bottom Auth Buttons (only on root menu) */}
      {!activeMenu && (
        <div className="mt-auto flex justify-between items-center pt-8">
          <button className="text-gray-700 text-base">Log in</button>
          <button className="px-7 py-2 bg-black text-white rounded-full text-base font-semibold">
            Sign up
          </button>
        </div>
      )}
    </div>
  );
};

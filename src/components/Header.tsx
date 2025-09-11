import React, { useState } from "react";
import { ChevronDown, Volume2, Menu } from "lucide-react";
import { Navbar } from "./Navbar"; // new file

// Import dropdowns
import { CreativePlatformDropdown } from "./dropdowns/CreativePlatformDropdown";
import { AgentsPlatformDropdown } from "./dropdowns/AgentsPlatformDropdown";
import { DevelopersDropdown } from "./dropdowns/DevelopersDropdown";
import { ResourcesDropdown } from "./dropdowns/ResourcesDropdown";

interface NavItemProps {
  label: string;
  DropdownComponent?: React.ComponentType<{
    isOpen: boolean;
    onClose: () => void;
  }>;
}

const NavItem: React.FC<NavItemProps> = ({ label, DropdownComponent }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 py-2 px-3 rounded-md hover:bg-gray-50 transition-colors">
        <span className="font-medium">{label}</span>
        {DropdownComponent && (
          <ChevronDown
            className={`w-4 h-4 transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        )}
      </button>

      {DropdownComponent && (
        <DropdownComponent isOpen={isOpen} onClose={() => setIsOpen(false)} />
      )}
    </div>
  );
};

export const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-100 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo + Desktop Nav */}
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-2">
            <Volume2 className="w-8 h-8 text-black" />
            <span className="text-xl font-bold text-black">ElevenLabs</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            <NavItem
              label="Creative Platform"
              DropdownComponent={CreativePlatformDropdown}
            />
            <NavItem
              label="Agents Platform"
              DropdownComponent={AgentsPlatformDropdown}
            />
            <NavItem
              label="Developers"
              DropdownComponent={DevelopersDropdown}
            />
            <NavItem
              label="Resources"
              DropdownComponent={ResourcesDropdown}
            />
            <NavItem label="Enterprise" />
            <NavItem label="Pricing" />
          </nav>
        </div>

        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex items-center space-x-3">
          <button className="text-gray-700 hover:text-gray-900 font-medium px-4 py-2 rounded-md hover:bg-gray-50 transition-colors">
            Log in
          </button>
          <button className="bg-black text-white font-medium px-4 py-2 rounded-full hover:bg-gray-800 transition-colors">
            Sign up
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setMobileOpen(true)}
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Navbar */}
      <Navbar isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
};

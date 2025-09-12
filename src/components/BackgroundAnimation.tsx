import React from "react";

// Simple animated SVG gradient background, blurred and positioned behind content
export const BackgroundAnimation: React.FC = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden">
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 1920 1080"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full absolute"
      style={{ minHeight: 800 }}
    >
      <defs>
        <radialGradient id="bg1" cx="50%" cy="50%" r="80%" fx="60%" fy="40%" gradientTransform="rotate(20)">
          <stop offset="0%" stopColor="#6C63FF" stopOpacity="0.25" />
          <stop offset="60%" stopColor="#FF6C9C" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="bg2" cx="50%" cy="50%" r="80%" fx="30%" fy="70%" gradientTransform="rotate(-10)">
          <stop offset="0%" stopColor="#00CFFF" stopOpacity="0.18" />
          <stop offset="80%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="1200" cy="600" rx="900" ry="400" fill="url(#bg1)" filter="url(#blur1)" />
      <ellipse cx="600" cy="900" rx="700" ry="300" fill="url(#bg2)" filter="url(#blur2)" />
      <filter id="blur1">
        <feGaussianBlur stdDeviation="80" />
      </filter>
      <filter id="blur2">
        <feGaussianBlur stdDeviation="120" />
      </filter>
    </svg>
    <style>{`
      @media (max-width: 900px) {
        svg { min-height: 600px; }
      }
    `}</style>
  </div>
);
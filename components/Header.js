import React from "react";

function Header() {
  return (
    <header className="app-header">
      <h1 className="app-title">
        COVID<span className="dot">•</span>19 Tracker
      </h1>
      <p className="app-subtitle">Global public health data, visualized</p>
      <svg
        className="pulse-line"
        viewBox="0 0 600 60"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <polyline
          points="0,30 120,30 145,10 165,50 190,30 260,30 280,5 300,55 320,30 600,30"
          fill="none"
          stroke="#2E8B84"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </header>
  );
}

export default Header;

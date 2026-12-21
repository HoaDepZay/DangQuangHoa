// src/components/Navbar.jsx
import React from "react";
import PersonalIfnormation from "../data/personalInfo";

export const Navbar = ({
  chapters,
  activeChapterId,
  scrollPercent,
  onNavClick,
}) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/75 backdrop-blur-md border-b border-zinc-800/80">
      {/* Top 1px scroll progress bar */}
      <div className="w-full h-[2px] bg-zinc-900">
        <div
          className="h-full bg-white transition-[width] duration-75"
          style={{ width: `${scrollPercent}%` }}
        />
      </div>

      <nav className="max-w-6xl mx-auto px-4 md:px-8 h-14 flex items-center justify-between gap-4">
        <button
          onClick={() => onNavClick("home")}
          className="text-sm md:text-base font-bold tracking-tight text-white hover:text-zinc-300 transition-colors shrink-0"
        >
          {PersonalIfnormation.name}
        </button>

        <ul className="flex items-center gap-1 md:gap-2 overflow-x-auto no-scrollbar">
          {chapters.map((ch) => {
            const isActive = ch.id === activeChapterId;
            return (
              <li key={ch.id} className="shrink-0">
                <button
                  onClick={() => onNavClick(ch.id)}
                  className={`px-2.5 py-1.5 rounded text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-white text-black font-semibold"
                      : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                  }`}
                >
                  <span className="hidden sm:inline font-mono text-[10px] mr-1.5 opacity-60">
                    {ch.num}
                  </span>
                  {ch.name}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
};

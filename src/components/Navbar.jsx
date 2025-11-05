// src/components/Navbar.jsx
import React, { useState, useEffect } from "react";
import { allIcons } from "./Icons";
import PersonalIfnormation from "../data/personalInfo";
export const Navbar = ({ pages, activePageIndex, onNavClick }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (isMobile) {
    // ===== MOBILE: Header + Bottom Nav =====
    return (
      <>
        <header className="w-full bg-black border-b border-gray-900 p-4 sticky top-0 z-40">
          <h1 className="text-xl font-bold text-white text-center">
            {PersonalIfnormation.name}
          </h1>
        </header>

        <nav className="fixed bottom-0 left-0 right-0 bg-black border-t border-gray-900 z-50">
          <ul className="flex justify-around items-center p-2">
            {pages.map((page, index) => {
              const Icon = allIcons[page.icon];
              const isActive = index === activePageIndex;
              return (
                <li key={page.id}>
                  <button
                    onClick={() => onNavClick(page.id)}
                    className={`flex flex-col items-center p-2 rounded-lg transition-colors min-w-[60px] ${
                      isActive
                        ? "text-blue-500"
                        : "text-gray-400 hover:text-gray-300"
                    }`}
                  >
                    <Icon className="w-6 h-6 mb-1" />
                    <span className="text-xs font-medium truncate w-full text-center">
                      {page.name}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </>
    );
  }

  // ===== DESKTOP: Sidebar =====
  return (
    <nav className="w-64 bg-black border-r border-gray-900 sticky top-0 h-screen">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-white mb-10">
          {PersonalIfnormation.name}
        </h1>

        <ul className="flex flex-col space-y-2 w-full">
          {pages.map((page, index) => {
            const Icon = allIcons[page.icon];
            const isActive = index === activePageIndex;
            return (
              <li key={page.id}>
                <button
                  onClick={() => onNavClick(page.id)}
                  className={`flex items-center space-x-3 w-full text-left px-4 py-2.5 rounded-lg transition-all duration-300 ${
                    isActive
                      ? "bg-red-800 text-white shadow-lg"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{page.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};

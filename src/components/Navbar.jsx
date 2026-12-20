// src/components/Navbar.jsx
import React from "react";
import { allIcons } from "./Icons";
import PersonalIfnormation from "../data/personalInfo";

export const Navbar = ({ pages, activePageIndex, onNavClick }) => {
  return (
    <nav
      className="
      z-50 border-zinc-800 bg-black
      w-full h-auto border-t
      md:w-64 md:h-screen md:p-6 md:border-t-0 md:border-r md:sticky md:top-0
    "
    >
      {/* Sidebar Title (Desktop) */}
      <div className="hidden md:block mb-10 pb-6 border-b border-zinc-900">
        <h1 className="text-xl font-bold tracking-tight text-white">
          {PersonalIfnormation.name}
        </h1>
        <p className="text-xs text-zinc-500 mt-1">Software &amp; ERP Engineer</p>
      </div>

      {/* Navigation Links */}
      <ul
        className="
        flex items-center p-1.5 flex-nowrap overflow-x-auto gap-1
        md:flex-col md:space-y-1.5 md:items-stretch md:p-0 md:overflow-x-hidden
      "
      >
        {pages.map((page, index) => {
          const Icon = allIcons[page.icon];
          const isActive = index === activePageIndex;

          return (
            <li key={page.id} className="w-auto md:w-full">
              <button
                onClick={() => onNavClick(page.id)}
                className={`
                  flex items-center rounded-md transition-colors duration-150
                  flex-col px-2 py-1.5 min-w-[68px]
                  md:flex-row md:w-full md:space-x-3 md:text-left md:px-3.5 md:py-2.5
                  ${
                    isActive
                      ? "bg-white text-black font-semibold"
                      : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                  }
                `}
              >
                <Icon className="w-4 h-4 mb-0.5 md:mb-0 shrink-0" />
                <span className="text-[11px] truncate w-full text-center md:text-sm md:text-left">
                  {page.name}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

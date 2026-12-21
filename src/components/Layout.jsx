// src/components/Layout.jsx
import React from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export const Layout = ({
  chapters,
  activeChapterId,
  scrollPercent,
  onNavClick,
  children,
}) => {
  return (
    <div className="relative z-10 min-h-screen flex flex-col">
      <Navbar
        chapters={chapters}
        activeChapterId={activeChapterId}
        scrollPercent={scrollPercent}
        onNavClick={onNavClick}
      />

      {/* Right-side floating Chapter Progress Rail (Desktop) */}
      <aside
        aria-label="Chapter progress"
        className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
      >
        {chapters.map((ch) => {
          const isActive = ch.id === activeChapterId;
          return (
            <button
              key={ch.id}
              onClick={() => onNavClick(ch.id)}
              className="group flex items-center gap-2.5 text-right"
              title={`${ch.num} — ${ch.name}`}
            >
              <span
                className={`text-[11px] font-mono transition-all duration-200 ${
                  isActive
                    ? "text-white opacity-100"
                    : "text-zinc-500 opacity-0 group-hover:opacity-100"
                }`}
              >
                {ch.name}
              </span>
              <span
                className={`block rounded-full transition-all duration-200 ${
                  isActive
                    ? "w-6 h-1.5 bg-white"
                    : "w-2 h-1.5 bg-zinc-700 group-hover:bg-zinc-400"
                }`}
              />
            </button>
          );
        })}
      </aside>

      <main className="flex-1">{children}</main>

      <Footer />
    </div>
  );
};

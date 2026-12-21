// src/components/Navbar.jsx
import React from "react";
import PersonalIfnormation from "../data/personalInfo";
import { useLanguage } from "../context/LanguageContext";
import { allIcons } from "./Icons";

export const Navbar = ({
  chapters,
  activeChapterId,
  scrollPercent,
  onNavClick,
}) => {
  const { lang, setLang } = useLanguage();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/75 backdrop-blur-md border-b border-zinc-800/80">
      {/* Top scroll progress bar */}
      <div className="w-full h-[2px] bg-zinc-900">
        <div
          className="h-full bg-white transition-[width] duration-75"
          style={{ width: `${scrollPercent}%` }}
        />
      </div>

      <nav className="max-w-6xl mx-auto px-4 md:px-8 h-14 flex items-center justify-between gap-3">
        <button
          onClick={() => onNavClick("home")}
          className="text-sm md:text-base font-bold tracking-tight text-white hover:text-zinc-300 transition-colors shrink-0"
        >
          {PersonalIfnormation.name}
        </button>

        <div className="flex items-center gap-2 md:gap-3 min-w-0">
          <ul className="flex items-center gap-1 md:gap-1.5 overflow-x-auto no-scrollbar">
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

          {/* CV Link */}
          <a
            href="/Dang-Quang-Hoa-CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono border border-zinc-700 hover:border-white text-zinc-200 hover:text-white rounded transition-colors shrink-0"
          >
            <span>CV</span>
            <allIcons.arrowUpRight className="w-3 h-3" />
          </a>

          {/* Language Switcher (VI / EN) */}
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center bg-zinc-900 border border-zinc-800 rounded p-0.5 shrink-0"
          >
            <button
              type="button"
              onClick={() => setLang("vi")}
              className={`px-2 py-1 text-[11px] font-mono rounded transition-colors ${
                lang === "vi"
                  ? "bg-white text-black font-semibold"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              VI
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-2 py-1 text-[11px] font-mono rounded transition-colors ${
                lang === "en"
                  ? "bg-white text-black font-semibold"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

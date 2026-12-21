// src/pages/HomePage.jsx
import React from "react";
import { motion } from "framer-motion";
import { Typewriter } from "../components/Typewriter";
import { images } from "../assets";
import PersonalIfnormation from "../data/personalInfo.js";
import { useLanguage } from "../context/LanguageContext";
import { allIcons } from "../components/Icons";

export const HomePage = ({ onExplore }) => {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col md:flex-row items-center justify-center max-w-5xl w-full text-center md:text-left py-12"
    >
      <div className="relative mb-8 md:mb-0 md:mr-14 flex-shrink-0">
        <img
          src={images.avatar}
          alt={PersonalIfnormation.name}
          className="rounded-full w-44 h-44 md:w-56 md:h-56 object-cover border border-zinc-700 grayscale-[15%] hover:grayscale-0 transition-all duration-300 shadow-2xl"
        />
      </div>

      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-zinc-400 mb-3">
          <span className="text-white font-semibold">Chapter 01</span>
          <span className="w-6 h-[1px] bg-zinc-700" />
          <span>{t.chapters.home.label}</span>
        </div>

        <p className="text-sm font-mono text-zinc-400 mb-1">
          {t.home.greeting}
        </p>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white my-2">
          {PersonalIfnormation.name}
        </h1>

        <h2 className="text-xl md:text-2xl font-medium text-zinc-300 h-9 font-mono">
          <Typewriter
            texts={[
              "Full-stack Developer",
              "ERP & Backend Engineer",
              "Student at HUIT",
              "Automation Developer",
            ]}
          />
        </h2>

        <p className="text-zinc-300 mt-5 text-base md:text-lg leading-relaxed">
          {t.home.bio}
        </p>

        {onExplore && (
          <div className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-4">
            <button
              onClick={onExplore}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-white text-black text-sm font-semibold hover:bg-zinc-200 transition-colors"
            >
              <span>{t.home.exploreBtn}</span>
              <allIcons.arrowDown className="w-4 h-4" />
            </button>
            <a
              href="/Dang-Quang-Hoa-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-zinc-600 text-white text-sm font-medium hover:border-white hover:bg-zinc-900 transition-colors bg-black/50 backdrop-blur-sm"
            >
              <span>{t.home.cvBtn}</span>
              <allIcons.arrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://github.com/HoaDepZay"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-zinc-700 text-zinc-200 text-sm font-medium hover:border-white hover:text-white transition-colors bg-black/50 backdrop-blur-sm"
            >
              {t.home.githubBtn}
            </a>
          </div>
        )}
      </div>
    </motion.div>
  );
};

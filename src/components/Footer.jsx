// src/components/Footer.jsx
import React from "react";
import { allIcons } from "./Icons";
import PersonalIfnormation from "../data/personalInfo";
import { useLanguage } from "../context/LanguageContext";

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="relative z-10 w-full bg-black/80 backdrop-blur-sm border-t border-zinc-900 text-zinc-500 p-6 text-center">
      <div className="flex justify-center space-x-6 mb-3">
        <a
          href="https://www.facebook.com/angquanghoa.2024/about"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition-colors"
        >
          <allIcons.facebook className="w-5 h-5" />
        </a>
        <a
          href="https://github.com/HoaDepZay"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition-colors"
        >
          <allIcons.github className="w-5 h-5" />
        </a>
        <a
          href="mailto:dangquanghoa206@gmail.com"
          className="hover:text-white transition-colors"
        >
          <allIcons.mail className="w-5 h-5" />
        </a>
      </div>
      <p className="text-xs font-mono">
        &copy; {new Date().getFullYear()} {PersonalIfnormation.name}.{" "}
        {t.footer.builtWith}
      </p>
    </footer>
  );
};

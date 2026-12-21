// src/pages/AboutPage.jsx
import React from "react";
import { PageHeader } from "../components/PageHeader";
import PersonalIfnormation from "../data/personalInfo.js";
import { useLanguage } from "../context/LanguageContext";

export const AboutPage = () => {
  const { t } = useLanguage();

  return (
    <div className="w-full max-w-4xl mx-auto">
      <PageHeader title={t.about.title} subtitle={t.about.subtitle} />
      <div className="space-y-6 text-zinc-300 text-base md:text-lg leading-relaxed">
        <p>
          {t.about.p1Prefix}{" "}
          <strong className="text-white">{PersonalIfnormation.name}</strong> (
          {PersonalIfnormation.DateOfBirth}). {t.about.p1Suffix}
        </p>
        <p>
          {t.about.p2Before}{" "}
          <strong className="text-white">{t.about.p2Highlight}</strong>{" "}
          {t.about.p2After}
        </p>
        <p>
          {t.about.p3Before}{" "}
          <strong className="text-white">HELICORP</strong> {t.about.p3Mid}{" "}
          <strong className="text-white">n8n</strong>
          {t.about.p3After}
        </p>
        <div className="pt-4 border-t border-zinc-800">
          <h3 className="text-xl font-semibold text-white mb-3">
            {t.about.goalTitle}
          </h3>
          <p className="text-zinc-400">{t.about.goalDesc}</p>
        </div>
      </div>
    </div>
  );
};

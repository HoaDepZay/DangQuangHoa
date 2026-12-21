// src/pages/SkillsPage.jsx
import React from "react";
import { PageHeader } from "../components/PageHeader";
import { TiltCard3D } from "../components/TiltCard3D";
import { allIcons } from "../components/Icons";
import { useLanguage } from "../context/LanguageContext";

export const SkillsPage = () => {
  const { t } = useLanguage();

  return (
    <div className="w-full max-w-5xl mx-auto">
      <PageHeader title={t.skills.title} subtitle={t.skills.subtitle} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {t.skills.groups.map((group) => (
          <TiltCard3D key={group.title} maxTilt={5} className="rounded-lg">
            <div className="bg-zinc-950/90 backdrop-blur-sm border border-zinc-800 hover:border-zinc-600 rounded-lg p-6 h-full transition-colors">
              <h3 className="text-base font-semibold text-white mb-4 pb-2 border-b border-zinc-900">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs font-mono bg-zinc-900 text-zinc-200 border border-zinc-800 px-2.5 py-1.5 rounded"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </TiltCard3D>
        ))}
      </div>

      <div>
        <h3 className="text-lg font-semibold text-white mb-5 border-b border-zinc-800 pb-2 tracking-wide">
          {t.skills.otherHeading}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {t.skills.softSkills.map((skill) => (
            <div
              key={skill}
              className="bg-zinc-950 border border-zinc-800 p-4 rounded-lg flex items-center hover:border-zinc-600 transition-colors"
            >
              <allIcons.checkCircle className="w-4 h-4 text-white mr-3 shrink-0" />
              <span className="text-zinc-300 text-sm">{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

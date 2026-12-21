// src/pages/EducationPage.jsx
import React from "react";
import { PageHeader } from "../components/PageHeader";
import { allIcons } from "../components/Icons";
import { useLanguage } from "../context/LanguageContext";

export const EducationPage = () => {
  const { t } = useLanguage();

  return (
    <div className="w-full max-w-5xl mx-auto">
      <PageHeader title={t.education.title} subtitle={t.education.subtitle} />

      {/* Education */}
      <div className="mb-12">
        <h3 className="text-xl font-semibold text-white mb-6">
          {t.education.eduHeading}
        </h3>
        <div className="relative pl-8 border-l border-zinc-800">
          <div className="mb-8 p-6 bg-zinc-950 border border-zinc-800 rounded-lg relative">
            <span className="absolute left-0 top-8 -translate-x-[calc(50%+1px)] bg-white w-3 h-3 rounded-full border-2 border-black"></span>
            <h4 className="text-xl font-bold text-white">
              {t.education.school}
            </h4>
            <p className="text-zinc-400 text-sm font-mono my-2">
              {t.education.period}
            </p>
            <p className="text-zinc-300 text-sm md:text-base">
              <span className="font-semibold text-white">
                {t.education.majorLabel}
              </span>{" "}
              {t.education.majorValue}
            </p>
            <p className="text-zinc-400 text-sm md:text-base mt-2">
              <span className="font-semibold text-white">
                {t.education.focusLabel}
              </span>{" "}
              {t.education.focusValue}
            </p>
          </div>
        </div>
      </div>

      {/* Certifications */}
      <div>
        <h3 className="text-xl font-semibold text-white mb-6">
          {t.education.certHeading}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-zinc-950 border border-zinc-800 p-5 rounded-lg flex items-center space-x-4">
            <allIcons.award className="w-8 h-8 text-white flex-shrink-0" />
            <div>
              <h4 className="text-base font-semibold text-white">
                n8n Automation Professional
              </h4>
              <p className="text-sm text-zinc-400">n8n.io Official</p>
            </div>
          </div>
          <div className="bg-zinc-950 border border-zinc-800 p-5 rounded-lg flex items-center space-x-4">
            <allIcons.award className="w-8 h-8 text-white flex-shrink-0" />
            <div>
              <h4 className="text-base font-semibold text-white">
                Advanced SQL for Data Analysis
              </h4>
              <p className="text-sm text-zinc-400">Coursera</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

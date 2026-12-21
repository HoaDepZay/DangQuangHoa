// src/pages/ExperiencePage.jsx
import React from "react";
import { PageHeader } from "../components/PageHeader";
import { useLanguage } from "../context/LanguageContext";

export const ExperiencePage = () => {
  const { t } = useLanguage();

  return (
    <div className="w-full max-w-5xl mx-auto">
      <PageHeader
        title={t.experience.title}
        subtitle={t.experience.subtitle}
      />
      <div className="relative pl-8 border-l border-zinc-800 space-y-8">
        {t.experience.items.map((item) => (
          <div
            key={item.role}
            className="p-6 bg-zinc-950 border border-zinc-800 rounded-lg relative"
          >
            <span
              className={`absolute left-0 top-8 -translate-x-[calc(50%+1px)] w-3 h-3 rounded-full border-2 border-black ${
                item.active ? "bg-white" : "bg-zinc-600"
              }`}
            ></span>
            <h4
              className={`text-xl font-bold ${
                item.active ? "text-white" : "text-zinc-200"
              }`}
            >
              {item.role}
            </h4>
            <p
              className={`text-sm font-mono my-2 ${
                item.active ? "text-zinc-400" : "text-zinc-500"
              }`}
            >
              {item.org}
            </p>
            <ul
              className={`list-disc list-inside text-sm md:text-base space-y-2 mt-4 ${
                item.active ? "text-zinc-300" : "text-zinc-400"
              }`}
            >
              {item.bullets.map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

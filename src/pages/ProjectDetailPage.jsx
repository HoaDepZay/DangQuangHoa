// src/pages/ProjectDetailPage.jsx
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { TiltCard3D } from "../components/TiltCard3D";
import { getLocalizedProject } from "../data/projectsData";
import { useLanguage } from "../context/LanguageContext";
import { allIcons } from "../components/Icons";

const GithubIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

export const ProjectDetailPage = ({ project: rawProject, onBack }) => {
  const { lang, t } = useLanguage();
  const project = getLocalizedProject(rawProject, lang);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [project.slug]);

  const { docs } = project;
  const statusText =
    project.statusKey === "inProgress"
      ? t.projects.statusInProgress
      : project.statusKey === "active"
      ? t.projects.statusActive
      : null;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 w-full max-w-5xl mx-auto px-5 md:px-10 pt-24 pb-24"
    >
      {/* Top Breadcrumb & Back */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-zinc-800">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-300 hover:text-white border border-zinc-800 hover:border-white bg-zinc-950/90 px-3.5 py-2 rounded-md transition-colors"
        >
          <allIcons.arrowLeft className="w-3.5 h-3.5" />
          <span>{t.projects.backToTimeline}</span>
        </button>

        <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
          <span>DOCS</span>
          <span>/</span>
          <span className="text-zinc-300">{project.slug}</span>
        </div>
      </div>

      {/* Hero Header */}
      <header className="mb-10">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="text-xs font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded bg-zinc-900 text-white border border-zinc-700 font-mono">
            {project.period}
          </span>
          <span className="text-xs text-zinc-500 font-mono">
            {project.exactDates}
          </span>
          {statusText && (
            <span className="text-[11px] font-medium px-2.5 py-0.5 rounded border border-zinc-700 text-zinc-200 bg-zinc-900">
              {statusText}
            </span>
          )}
        </div>

        <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-3">
          {project.title}
        </h1>
        <p className="text-base md:text-lg text-zinc-400 leading-relaxed max-w-3xl">
          {project.subtitle || project.description}
        </p>

        {/* Action Links & Tags */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] bg-zinc-900 text-zinc-300 border border-zinc-800 px-2.5 py-1 rounded font-mono"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {project.repos?.map((repo) => (
              <a
                key={repo.url}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-medium bg-zinc-950 hover:bg-zinc-900 text-zinc-200 hover:text-white border border-zinc-700 hover:border-white px-3.5 py-2 rounded-md transition-colors"
              >
                <GithubIcon />
                {repo.label}
              </a>
            ))}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-semibold bg-white hover:bg-zinc-200 text-black px-4 py-2 rounded-md transition-colors"
              >
                <span>{t.projects.viewDemo}</span>
                <allIcons.arrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
            {project.downloadUrl && project.downloadUrl !== "#" && (
              <a
                href={project.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-semibold bg-white hover:bg-zinc-200 text-black px-4 py-2 rounded-md transition-colors"
              >
                {project.downloadText || t.projects.downloadDefault}
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Optional Project Screenshot */}
      {project.image && (
        <TiltCard3D maxTilt={3} className="rounded-lg mb-12">
          <div className="rounded-lg overflow-hidden border border-zinc-800 bg-black">
            <img
              src={project.image}
              alt={project.title}
              className="w-full max-h-[440px] object-cover"
            />
          </div>
        </TiltCard3D>
      )}

      {/* Main Docs Layout */}
      <div className="space-y-10">
        {/* 1. Overview */}
        <section className="bg-zinc-950/90 backdrop-blur-sm border border-zinc-800 rounded-lg p-6 md:p-8">
          <h2 className="text-lg font-semibold text-white mb-3 flex items-center gap-2.5">
            <span className="text-xs font-mono text-zinc-500">01</span>
            {t.projects.detailSections.overview}
          </h2>
          <p className="text-sm md:text-base text-zinc-300 leading-relaxed">
            {docs.overview}
          </p>
          {project.testAccount && (
            <div className="mt-4 pt-4 border-t border-zinc-900 flex flex-wrap items-center gap-2 text-xs">
              <span className="text-zinc-500 font-medium">
                {t.projects.testAccountLabel}
              </span>
              <span className="text-zinc-200 font-mono bg-zinc-900 border border-zinc-800 px-2 py-1 rounded">
                {project.testAccount}
              </span>
            </div>
          )}
        </section>

        {/* 2. Architecture */}
        <section className="bg-zinc-950/90 backdrop-blur-sm border border-zinc-800 rounded-lg p-6 md:p-8">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2.5">
            <span className="text-xs font-mono text-zinc-500">02</span>
            {t.projects.detailSections.architecture}
          </h2>
          <ul className="space-y-3">
            {docs.architecture.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm text-zinc-300 leading-relaxed"
              >
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-white shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 3. Key Functional Modules */}
        <section>
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2.5">
            <span className="text-xs font-mono text-zinc-500">03</span>
            {t.projects.detailSections.modules}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {docs.modules.map((mod) => (
              <TiltCard3D key={mod.name} maxTilt={4} className="rounded-lg">
                <div className="bg-zinc-950/90 backdrop-blur-sm border border-zinc-800 hover:border-zinc-600 rounded-lg p-5 h-full transition-colors">
                  <h3 className="text-base font-semibold text-white mb-2">
                    {mod.name}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {mod.detail}
                  </p>
                </div>
              </TiltCard3D>
            ))}
          </div>
        </section>

        {/* 4. Engineering Highlights */}
        <section className="bg-zinc-950/90 backdrop-blur-sm border border-zinc-800 rounded-lg p-6 md:p-8">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2.5">
            <span className="text-xs font-mono text-zinc-500">04</span>
            {t.projects.detailSections.highlights}
          </h2>
          <ul className="space-y-3">
            {docs.highlights.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm text-zinc-300 leading-relaxed"
              >
                <span className="font-mono text-xs text-zinc-500 mt-0.5 shrink-0">
                  [{String(idx + 1).padStart(2, "0")}]
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 5. Tech Stack Table */}
        <section className="bg-zinc-950/90 backdrop-blur-sm border border-zinc-800 rounded-lg p-6 md:p-8">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2.5">
            <span className="text-xs font-mono text-zinc-500">05</span>
            {t.projects.detailSections.techStack}
          </h2>
          <div className="divide-y divide-zinc-900 border border-zinc-900 rounded-md overflow-hidden">
            {docs.techStack.map((row) => (
              <div
                key={row.layer}
                className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 px-4 py-3 bg-black/40 text-sm"
              >
                <span className="sm:w-48 shrink-0 font-mono text-xs text-zinc-400">
                  {row.layer}
                </span>
                <span className="text-zinc-200">{row.stack}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Source Markdown Files on GitHub */}
        {project.sourceDocs?.length > 0 && (
          <section className="bg-zinc-950/90 backdrop-blur-sm border border-zinc-800 rounded-lg p-6 md:p-8">
            <h2 className="text-lg font-semibold text-white mb-2 flex items-center gap-2.5">
              <span className="text-xs font-mono text-zinc-500">06</span>
              {t.projects.detailSections.sourceDocs}
            </h2>
            <p className="text-xs text-zinc-500 mb-4">
              {t.projects.detailSections.sourceDocsDesc}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.sourceDocs.map((doc) => (
                <a
                  key={doc.url}
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-600 px-3 py-1.5 rounded transition-colors"
                >
                  <span>{doc.name}</span>
                  <allIcons.arrowUpRight className="w-3 h-3" />
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </motion.article>
  );
};

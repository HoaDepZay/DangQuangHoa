// src/pages/ProjectsPage.jsx
import React from "react";
import { PageHeader } from "../components/PageHeader";
import { TiltCard3D } from "../components/TiltCard3D";
import { projectsData, getLocalizedProject } from "../data/projectsData";
import { useLanguage } from "../context/LanguageContext";
import { allIcons } from "../components/Icons";

const GithubIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

export const ProjectsPage = ({ onSelectProject }) => {
  const { lang, t } = useLanguage();

  return (
    <div className="w-full max-w-5xl mx-auto pb-8">
      <PageHeader title={t.projects.title} subtitle={t.projects.subtitle} />

      <div className="relative pl-6 md:pl-8 border-l border-zinc-800 space-y-10">
        {projectsData.map((rawProject, index) => {
          const project = getLocalizedProject(rawProject, lang);
          const statusText =
            project.statusKey === "inProgress"
              ? t.projects.statusInProgress
              : project.statusKey === "active"
              ? t.projects.statusActive
              : null;

          return (
            <div key={project.slug} className="relative group">
              <span
                className={`absolute -left-[31px] md:-left-[39px] top-1.5 w-3 h-3 rounded-full border-2 border-black transition-colors duration-200 ${
                  index === 0
                    ? "bg-white"
                    : "bg-zinc-600 group-hover:bg-white"
                }`}
              />

              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="inline-flex items-center text-xs font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded bg-zinc-900 text-white border border-zinc-700 font-mono">
                  {project.period}
                </span>
                <span className="text-xs text-zinc-500 font-mono">
                  {project.exactDates}
                </span>
              </div>

              <TiltCard3D maxTilt={4} className="rounded-lg">
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectProject?.(project.slug)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectProject?.(project.slug);
                    }
                  }}
                  className="cursor-pointer bg-zinc-950/90 backdrop-blur-sm border border-zinc-800 hover:border-zinc-500 rounded-lg overflow-hidden flex flex-col lg:flex-row transition-colors duration-200 text-left"
                >
                  {project.image && (
                    <div className="relative overflow-hidden w-full lg:w-72 xl:w-80 h-48 lg:h-auto shrink-0 bg-black border-b lg:border-b-0 lg:border-r border-zinc-800">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                      />
                    </div>
                  )}

                  <div className="flex-1 p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-2.5">
                        <h4 className="text-lg md:text-xl font-bold text-white tracking-tight group-hover:underline decoration-zinc-500 underline-offset-4">
                          {project.title}
                        </h4>
                        {statusText && (
                          <span
                            className={`text-[11px] font-medium px-2.5 py-0.5 rounded border shrink-0 ${
                              project.statusKey === "inProgress"
                                ? "border-zinc-700 text-zinc-300 bg-zinc-900"
                                : "border-zinc-600 text-white bg-zinc-900"
                            }`}
                          >
                            {statusText}
                          </span>
                        )}
                      </div>

                      <p className="text-zinc-400 mb-4 text-sm leading-relaxed">
                        {project.description}
                      </p>

                      <div className="mt-4 pt-4 border-t border-zinc-900 space-y-1.5 text-xs">
                        {project.tech && (
                          <div className="flex items-start gap-2">
                            <span className="text-zinc-500 font-medium w-28 shrink-0">
                              {t.projects.techLabel}
                            </span>
                            <span className="text-zinc-300">{project.tech}</span>
                          </div>
                        )}
                        {project.database && (
                          <div className="flex items-start gap-2">
                            <span className="text-zinc-500 font-medium w-28 shrink-0">
                              {t.projects.dbLabel}
                            </span>
                            <span className="text-zinc-300">
                              {project.database}
                            </span>
                          </div>
                        )}
                        {project.host && (
                          <div className="flex items-start gap-2">
                            <span className="text-zinc-500 font-medium w-28 shrink-0">
                              {t.projects.hostLabel}
                            </span>
                            <span className="text-zinc-300">{project.host}</span>
                          </div>
                        )}
                        {project.testAccount && (
                          <div className="flex items-start gap-2">
                            <span className="text-zinc-500 font-medium w-28 shrink-0">
                              {t.projects.testAccountLabel}
                            </span>
                            <span className="text-zinc-200 font-mono bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded text-[11px]">
                              {project.testAccount}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-zinc-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] bg-zinc-900 text-zinc-300 border border-zinc-800 px-2 py-0.5 rounded font-mono"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div
                        className="flex flex-wrap items-center gap-2 shrink-0"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => onSelectProject?.(project.slug)}
                          className="flex items-center gap-1.5 text-xs font-semibold bg-white hover:bg-zinc-200 text-black px-3 py-1.5 rounded-md transition-colors"
                        >
                          <span>{t.projects.viewDocs}</span>
                          <allIcons.arrowRight className="w-3.5 h-3.5" />
                        </button>

                        {project.repos?.map((repo) => (
                          <a
                            key={repo.url}
                            href={repo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 text-xs font-medium bg-transparent hover:bg-zinc-900 text-zinc-200 hover:text-white border border-zinc-700 hover:border-white px-3 py-1.5 rounded-md transition-colors"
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
                            className="flex items-center gap-1.5 text-xs font-medium bg-transparent hover:bg-zinc-900 text-zinc-200 hover:text-white border border-zinc-700 hover:border-white px-3 py-1.5 rounded-md transition-colors"
                          >
                            <span>{t.projects.demo}</span>
                            <allIcons.arrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}

                        {project.downloadUrl && project.downloadUrl !== "#" && (
                          <a
                            href={project.downloadUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 text-xs font-medium bg-transparent hover:bg-zinc-900 text-zinc-200 hover:text-white border border-zinc-700 hover:border-white px-3 py-1.5 rounded-md transition-colors"
                          >
                            {project.downloadText || t.projects.downloadDefault}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard3D>
            </div>
          );
        })}
      </div>
    </div>
  );
};

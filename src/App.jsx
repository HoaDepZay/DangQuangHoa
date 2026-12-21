// src/App.jsx
import React, { useState, useMemo, useEffect, useRef } from "react";
import { Layout } from "./components/Layout";
import { StoryScene3D } from "./components/StoryScene3D";
import { StoryChapter } from "./components/StoryChapter";

import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { EducationPage } from "./pages/EducationPage";
import { ExperiencePage } from "./pages/ExperiencePage";
import { SkillsPage } from "./pages/SkillsPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { ProjectDetailPage } from "./pages/ProjectDetailPage";
import { ContactPage } from "./pages/ContactPage";
import { projectsData } from "./data/projectsData";
import { useLanguage } from "./context/LanguageContext";

const getSlugFromHash = () => {
  const hash = window.location.hash;
  if (hash.startsWith("#project/")) {
    return hash.replace("#project/", "").trim();
  }
  return null;
};

export default function App() {
  const { t } = useLanguage();

  const chapters = useMemo(
    () => [
      { id: "home", num: "01", label: t.chapters.home.label, name: t.chapters.home.name },
      { id: "about", num: "02", label: t.chapters.about.label, name: t.chapters.about.name },
      { id: "journey", num: "03", label: t.chapters.journey.label, name: t.chapters.journey.name },
      { id: "skills", num: "04", label: t.chapters.skills.label, name: t.chapters.skills.name },
      { id: "projects", num: "05", label: t.chapters.projects.label, name: t.chapters.projects.name },
      { id: "contact", num: "06", label: t.chapters.contact.label, name: t.chapters.contact.name },
    ],
    [t]
  );

  const [activeChapterId, setActiveChapterId] = useState("home");
  const [selectedProjectSlug, setSelectedProjectSlug] = useState(getSlugFromHash);
  const [scrollPercent, setScrollPercent] = useState(0);
  const scrollProgressRef = useRef(0);

  const selectedProject = useMemo(
    () => projectsData.find((p) => p.slug === selectedProjectSlug) || null,
    [selectedProjectSlug]
  );

  useEffect(() => {
    const onHashChange = () => {
      setSelectedProjectSlug(getSlugFromHash());
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    fetch("/api/log-ip")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) console.log("Visitor logged:", data);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        maxScroll > 0 ? Math.min(Math.max(scrollTop / maxScroll, 0), 1) : 0;
      scrollProgressRef.current = progress;
      setScrollPercent(progress * 100);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [selectedProjectSlug]);

  useEffect(() => {
    if (selectedProject) {
      setActiveChapterId("projects");
      return;
    }

    const sections = document.querySelectorAll("section[data-chapter]");
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-chapter");
            if (id) setActiveChapterId(id);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [selectedProject]);

  const handleNavClick = (chapterId) => {
    if (selectedProjectSlug) {
      setSelectedProjectSlug(null);
      if (window.location.hash) {
        window.history.pushState("", document.title, window.location.pathname);
      }
      setTimeout(() => {
        const el = document.getElementById(chapterId);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
      return;
    }
    const el = document.getElementById(chapterId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSelectProject = (slug) => {
    window.location.hash = `project/${slug}`;
    setSelectedProjectSlug(slug);
  };

  const handleBackFromProject = () => {
    handleNavClick("projects");
  };

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <StoryScene3D scrollProgressRef={scrollProgressRef} />

      <Layout
        chapters={chapters}
        activeChapterId={activeChapterId}
        scrollPercent={scrollPercent}
        onNavClick={handleNavClick}
      >
        {selectedProject ? (
          <ProjectDetailPage
            project={selectedProject}
            onBack={handleBackFromProject}
          />
        ) : (
          <>
            <section
              id="home"
              data-chapter="home"
              className="relative min-h-screen flex items-center justify-center px-5 md:px-10 pt-16"
            >
              <HomePage onExplore={() => handleNavClick("about")} />
            </section>

            <StoryChapter
              id="about"
              chapterNumber="Chapter 02"
              chapterLabel={t.chapters.about.label}
            >
              <AboutPage />
            </StoryChapter>

            <StoryChapter
              id="journey"
              chapterNumber="Chapter 03"
              chapterLabel={t.chapters.journey.label}
            >
              <div className="space-y-16">
                <EducationPage />
                <ExperiencePage />
              </div>
            </StoryChapter>

            <StoryChapter
              id="skills"
              chapterNumber="Chapter 04"
              chapterLabel={t.chapters.skills.label}
            >
              <SkillsPage />
            </StoryChapter>

            <StoryChapter
              id="projects"
              chapterNumber="Chapter 05"
              chapterLabel={t.chapters.projects.label}
            >
              <ProjectsPage onSelectProject={handleSelectProject} />
            </StoryChapter>

            <StoryChapter
              id="contact"
              chapterNumber="Chapter 06"
              chapterLabel={t.chapters.contact.label}
              className="pb-28"
            >
              <ContactPage />
            </StoryChapter>
          </>
        )}
      </Layout>
    </div>
  );
}

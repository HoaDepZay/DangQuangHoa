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

const getSlugFromHash = () => {
  const hash = window.location.hash;
  if (hash.startsWith("#project/")) {
    return hash.replace("#project/", "").trim();
  }
  return null;
};

export default function App() {
  const chapters = useMemo(
    () => [
      { id: "home", num: "01", label: "Prologue", name: "Trang chủ" },
      { id: "about", num: "02", label: "Philosophy", name: "Về tôi" },
      { id: "journey", num: "03", label: "Foundation", name: "Hành trình" },
      { id: "skills", num: "04", label: "Craft & Stack", name: "Kỹ năng" },
      { id: "projects", num: "05", label: "Chronicles", name: "Dự án" },
      { id: "contact", num: "06", label: "Epilogue", name: "Liên hệ" },
    ],
    []
  );

  const [activeChapterId, setActiveChapterId] = useState("home");
  const [selectedProjectSlug, setSelectedProjectSlug] = useState(getSlugFromHash);
  const [scrollPercent, setScrollPercent] = useState(0);
  const scrollProgressRef = useRef(0);

  const selectedProject = useMemo(
    () => projectsData.find((p) => p.slug === selectedProjectSlug) || null,
    [selectedProjectSlug]
  );

  // Sync browser Back/Forward hash navigation
  useEffect(() => {
    const onHashChange = () => {
      setSelectedProjectSlug(getSlugFromHash());
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Visitor IP log (Vercel)
  useEffect(() => {
    fetch("/api/log-ip")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) console.log("Visitor logged:", data);
      })
      .catch(() => {});
  }, []);

  // Track global window scroll for 3D WebGL camera + progress bar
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

  // Track active chapter via IntersectionObserver (main storytelling mode)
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
      {/* Persistent 3D WebGL Space */}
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
            {/* Chapter 01: Prologue / Hero */}
            <section
              id="home"
              data-chapter="home"
              className="relative min-h-screen flex items-center justify-center px-5 md:px-10 pt-16"
            >
              <HomePage onExplore={() => handleNavClick("about")} />
            </section>

            {/* Chapter 02: About */}
            <StoryChapter
              id="about"
              chapterNumber="Chapter 02"
              chapterLabel="Philosophy & Focus"
            >
              <AboutPage />
            </StoryChapter>

            {/* Chapter 03: Education & Experience */}
            <StoryChapter
              id="journey"
              chapterNumber="Chapter 03"
              chapterLabel="Education & Experience"
            >
              <div className="space-y-16">
                <EducationPage />
                <ExperiencePage />
              </div>
            </StoryChapter>

            {/* Chapter 04: Skills */}
            <StoryChapter
              id="skills"
              chapterNumber="Chapter 04"
              chapterLabel="Engineering Stack"
            >
              <SkillsPage />
            </StoryChapter>

            {/* Chapter 05: Projects */}
            <StoryChapter
              id="projects"
              chapterNumber="Chapter 05"
              chapterLabel="Selected Works (GitHub Timeline)"
            >
              <ProjectsPage onSelectProject={handleSelectProject} />
            </StoryChapter>

            {/* Chapter 06: Contact */}
            <StoryChapter
              id="contact"
              chapterNumber="Chapter 06"
              chapterLabel="Connect"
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

// src/App.jsx
import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Import Layout
import { Layout } from "./components/Layout";

// Import tất cả các Pages
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { EducationPage } from "./pages/EducationPage";
import { ExperiencePage } from "./pages/ExperiencePage";
import { SkillsPage } from "./pages/SkillsPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { PersonalCornerPage } from "./pages/PersonalCornerPage";
import { ContactPage } from "./pages/ContactPage";

export default function App() {
  const pages = useMemo(
    () => [
      { id: "home", name: "Trang chủ", icon: "home", component: HomePage },
      { id: "about", name: "Về tôi", icon: "user", component: AboutPage },
      {
        id: "education",
        name: "Học vấn",
        icon: "graduationCap",
        component: EducationPage,
      },
      {
        id: "experience",
        name: "Kinh nghiệm",
        icon: "briefcase",
        component: ExperiencePage,
      },
      { id: "skills", name: "Kỹ năng", icon: "code", component: SkillsPage },
      {
        id: "projects",
        name: "Dự án",
        icon: "layers",
        component: ProjectsPage,
      },
      {
        id: "personal",
        name: "Góc cá nhân",
        icon: "bike",
        component: PersonalCornerPage,
      },
      { id: "contact", name: "Liên hệ", icon: "mail", component: ContactPage },
    ],
    []
  );

  const [pageIndex, setPageIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  // --- PHẦN CODE LOG IP (Đã thêm vào đúng vị trí) ---
  useEffect(() => {
    // Chỉ gọi API nếu đang chạy trên Vercel (hoặc môi trường có api/log-ip)
    fetch("/api/log-ip")
      .then((res) => {
        if (res.ok) return res.json();
        return null;
      })
      .then((data) => {
        if (data) console.log("Visitor logged:", data);
      })
      .catch((err) => {
        // Bỏ qua lỗi network ở localhost
      });
  }, []);
  // --------------------------------------------------

  const activePageId = pages[pageIndex].id;
  const ActiveComponent = pages[pageIndex].component;

  const handleNavClick = (pageId) => {
    const newIndex = pages.findIndex((p) => p.id === pageId);
    if (newIndex === pageIndex) return;

    setDirection(newIndex > pageIndex ? 1 : -1);
    setPageIndex(newIndex);
  };

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: [0.33, 1, 0.68, 1] },
    },
    exit: (direction) => ({
      x: direction > 0 ? "-100%" : "100%",
      opacity: 0,
      transition: { duration: 0.5, ease: [0.33, 1, 0.68, 1] },
    }),
  };

  return (
    <Layout
      pages={pages}
      activePageIndex={pageIndex}
      onNavClick={handleNavClick}
    >
      {/* Đã khôi phục lại phần hiển thị nội dung ở đây */}
      <div className="relative w-full h-full overflow-hidden">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={activePageId}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute w-full h-full p-6 md:p-12 overflow-y-auto"
            style={{ top: 0, left: 0 }}
          >
            <ActiveComponent />
          </motion.div>
        </AnimatePresence>
      </div>
    </Layout>
  );
}

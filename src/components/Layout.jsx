// src/components/Layout.jsx
import React, { useState, useEffect } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export const Layout = ({ pages, activePageIndex, onNavClick, children }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className={`app-layout ${isMobile ? "mobile" : "desktop"}`}>
      <Navbar
        pages={pages}
        activePageIndex={activePageIndex}
        onNavClick={onNavClick}
      />

      <main className={`app-main ${isMobile ? "mobile" : "desktop"}`}>
        <div className="app-content">{children}</div>
        <Footer />
      </main>
    </div>
  );
};

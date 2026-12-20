// src/components/Layout.jsx
import React from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import PersonalIfnormation from "../data/personalInfo";

export const Layout = ({ pages, activePageIndex, onNavClick, children }) => {
  return (
    <div className="flex flex-col-reverse md:flex-row h-screen bg-black text-white">
      <Navbar
        pages={pages}
        activePageIndex={activePageIndex}
        onNavClick={onNavClick}
      />

      <main className="flex-1 flex flex-col bg-black min-w-0">
        {/* Header (Mobile) */}
        <header className="w-full bg-black border-b border-zinc-800 p-4 sticky top-0 z-40 md:hidden">
          <h1 className="text-lg font-semibold tracking-tight text-white text-center">
            {PersonalIfnormation.name}
          </h1>
        </header>

        {/* Scrollable Content + Footer */}
        <div className="flex-1 flex flex-col overflow-y-auto">
          <div className="flex-1 h-full">{children}</div>
          <Footer />
        </div>
      </main>
    </div>
  );
};

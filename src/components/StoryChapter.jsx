// src/components/StoryChapter.jsx
import React from "react";
import { motion } from "framer-motion";

export const StoryChapter = ({ id, chapterNumber, chapterLabel, children, className = "" }) => {
  return (
    <section
      id={id}
      data-chapter={id}
      className={`relative scroll-mt-20 py-20 md:py-28 px-5 md:px-10 ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 40, rotateX: 5 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformPerspective: 1200 }}
        className="w-full max-w-5xl mx-auto"
      >
        {chapterNumber && (
          <div className="flex items-center gap-3 mb-4 text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
            <span className="text-white font-semibold">{chapterNumber}</span>
            <span className="w-8 h-[1px] bg-zinc-700" />
            <span>{chapterLabel}</span>
          </div>
        )}
        {children}
      </motion.div>
    </section>
  );
};

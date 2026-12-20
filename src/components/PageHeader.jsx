// src/components/PageHeader.jsx
import React from "react";

export const PageHeader = ({ title, subtitle }) => (
  <div className="mb-10 pb-6 border-b border-zinc-800">
    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">
      {title}
    </h2>
    <p className="text-base text-zinc-400">{subtitle}</p>
  </div>
);

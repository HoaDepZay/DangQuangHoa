// src/components/PageHeader.jsx
import React from "react";

export const PageHeader = ({ title, subtitle }) => (
  <div className="mb-10">
    <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">{title}</h2>
    <p className="text-lg text-gray-400">{subtitle}</p>
    <div className="w-20 h-1 bg-blue-500 mt-4 rounded-full"></div>
  </div>
);

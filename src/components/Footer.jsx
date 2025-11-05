// src/components/Footer.jsx
import React from "react";
import { allIcons } from "./Icons";

export const Footer = () => {
  return (
    <footer className="w-full bg-gray-900 text-gray-500 p-6 text-center mt-12 pb-7 md:pb-6 hidden md:block">
      <div className="flex justify-center space-x-6 mb-4">
        <a
          href="https://www.facebook.com/angquanghoa.2024/about"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-blue-500 transition-colors"
        >
          <allIcons.facebook className="w-6 h-6" />
        </a>
        <a
          href="https://github.com/HoaDepZay"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition-colors"
        >
          <allIcons.github className="w-6 h-6" />
        </a>
        <a
          href="dangquanghoa206@gmail.com"
          className="hover:text-blue-400 transition-colors"
        >
          <allIcons.mail className="w-6 h-6" />
        </a>
      </div>
      <p>
        &copy; {new Date().getFullYear()} Nguyễn Văn A. All rights reserved.
      </p>
    </footer>
  );
};

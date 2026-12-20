// src/pages/ContactPage.jsx
import React from "react";
import { PageHeader } from "../components/PageHeader";
import { allIcons } from "../components/Icons";

export const ContactPage = () => {
  return (
    <div className="w-full max-w-5xl mx-auto">
      <PageHeader title="Liên Hệ" subtitle="Hãy kết nối với tôi" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        <a
          href="https://www.facebook.com/angquanghoa.2024/about"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-zinc-950 border border-zinc-800 hover:border-white p-8 rounded-lg transition-colors"
        >
          <allIcons.facebook className="w-10 h-10 text-white mx-auto mb-4" />
          <h4 className="text-lg font-semibold text-white mb-1">Facebook</h4>
          <p className="text-sm text-zinc-400">Xem hồ sơ cá nhân</p>
        </a>
        <a
          href="https://github.com/HoaDepZay"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-zinc-950 border border-zinc-800 hover:border-white p-8 rounded-lg transition-colors"
        >
          <allIcons.github className="w-10 h-10 text-white mx-auto mb-4" />
          <h4 className="text-lg font-semibold text-white mb-1">GitHub</h4>
          <p className="text-sm text-zinc-400">Xem các dự án của tôi</p>
        </a>
        <a
          href="mailto:dangquanghoa206@gmail.com"
          className="bg-zinc-950 border border-zinc-800 hover:border-white p-8 rounded-lg transition-colors"
        >
          <allIcons.mail className="w-10 h-10 text-white mx-auto mb-4" />
          <h4 className="text-lg font-semibold text-white mb-1">Email</h4>
          <p className="text-sm text-zinc-400">dangquanghoa206@gmail.com</p>
        </a>
      </div>
    </div>
  );
};

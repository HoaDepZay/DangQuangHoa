// src/pages/ContactPage.jsx
import React from "react";
import { PageHeader } from "../components/PageHeader";
import { allIcons } from "../components/Icons";

export const ContactPage = () => {
  return (
    <div className="w-full">
      <PageHeader title="Liên Hệ" subtitle="Hãy kết nối với tôi" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        <a
          href="https://www.facebook.com/angquanghoa.2024/about"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gray-900 p-8 rounded-lg shadow-lg hover:bg-gray-800 transition-colors"
        >
          <allIcons.facebook className="w-12 h-12 text-blue-500 mx-auto mb-4" />
          <h4 className="text-xl font-semibold text-white">Facebook</h4>
          <p className="text-gray-400">Xem hồ sơ chuyên nghiệp</p>
        </a>
        <a
          href="https://github.com/HoaDepZay"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gray-900 p-8 rounded-lg shadow-lg hover:bg-gray-800 transition-colors"
        >
          <allIcons.github className="w-12 h-12 text-white mx-auto mb-4" />
          <h4 className="text-xl font-semibold text-white">GitHub</h4>
          <p className="text-gray-400">Xem các dự án của tôi</p>
        </a>
        <a
          href="dangquanghoa206gmail.com"
          className="bg-gray-900 p-8 rounded-lg shadow-lg hover:bg-gray-800 transition-colors"
        >
          <allIcons.mail className="w-12 h-12 text-blue-400 mx-auto mb-4" />
          <h4 className="text-xl font-semibold text-white">Email</h4>
          <p className="text-gray-400">dangquanghoa206gmail.com</p>
        </a>
      </div>
    </div>
  );
};

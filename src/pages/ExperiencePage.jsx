// src/pages/ExperiencePage.jsx
import React from "react";
import { PageHeader } from "../components/PageHeader";

export const ExperiencePage = () => {
  return (
    <div className="w-full max-w-5xl mx-auto">
      <PageHeader title="Kinh Nghiệm" subtitle="Con đường sự nghiệp thực tế" />
      <div className="relative pl-8 border-l border-zinc-800 space-y-8">
        {/* HELICORP */}
        <div className="p-6 bg-zinc-950 border border-zinc-800 rounded-lg relative">
          <span className="absolute left-0 top-8 -translate-x-[calc(50%+1px)] bg-white w-3 h-3 rounded-full border-2 border-black"></span>
          <h4 className="text-xl font-bold text-white">Cộng tác viên IT</h4>
          <p className="text-zinc-400 text-sm font-mono my-2">
            HELICORP | 2024 - Hiện tại
          </p>
          <ul className="list-disc list-inside text-zinc-300 text-sm md:text-base space-y-2 mt-4">
            <li>Tham gia xử lý và tối ưu hóa hệ thống ERP của công ty.</li>
            <li>
              Phân tích, thiết kế luồng vận hành doanh nghiệp (Business Process
              Flow).
            </li>
            <li>Xây dựng và duy trì hệ thống quản lý đơn hàng (OMS) nội bộ.</li>
            <li>
              Sử dụng n8n để kết nối và tự động hóa luồng dữ liệu giữa các nền
              tảng bán hàng (Shopee, Lazada) và hệ thống ERP.
            </li>
          </ul>
        </div>

        {/* Freelance */}
        <div className="p-6 bg-zinc-950 border border-zinc-800 rounded-lg relative">
          <span className="absolute left-0 top-8 -translate-x-[calc(50%+1px)] bg-zinc-600 w-3 h-3 rounded-full border-2 border-black"></span>
          <h4 className="text-xl font-bold text-zinc-200">
            Freelance n8n Developer
          </h4>
          <p className="text-zinc-500 text-sm font-mono my-2">
            Các dự án cá nhân | 2023 - 2024
          </p>
          <ul className="list-disc list-inside text-zinc-400 text-sm md:text-base space-y-2 mt-4">
            <li>Xây dựng các kịch bản tự động hóa cho khách hàng nhỏ.</li>
            <li>Tích hợp API của bên thứ ba (Google Sheets, Telegram, CRM).</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

// src/pages/ExperiencePage.jsx
import React from "react";
import { PageHeader } from "../components/PageHeader";

export const ExperiencePage = () => {
  return (
    <div className="w-full">
      <PageHeader title="Kinh Nghiệm" subtitle="Con đường sự nghiệp thực tế" />
      <div className="relative pl-8 border-l-2 border-gray-700">
        {/* Mục HELICORP */}
        <div className="mb-8 p-6 bg-gray-900 rounded-lg shadow-lg relative">
          <span className="absolute left-0 top-8 -translate-x-[calc(50%+1px)] bg-blue-500 w-4 h-4 rounded-full border-4 border-gray-900"></span>
          <h4 className="text-2xl font-bold text-white">Cộng tác viên IT</h4>
          <p className="text-blue-400 font-medium my-2">
            HELICORP | 2024 - Hiện tại
          </p>
          <ul className="list-disc list-inside text-gray-300 space-y-2 mt-4">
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

        {/* Mục khác (ví dụ) */}
        <div className="p-6 bg-gray-900 rounded-lg shadow-lg relative">
          <span className="absolute left-0 top-8 -translate-x-[calc(50%+1px)] bg-gray-600 w-4 h-4 rounded-full border-4 border-gray-900"></span>ddddddddddddddddddddddddddddddddd
          <h4 className="text-2xl font-bold text-gray-400">
            Freelance n8n Developer
          </h4>
          <p className="text-gray-500 font-medium my-2">
            Các dự án cá nhân | 2023 - 2024
          </p>
          <ul className="list-disc list-inside text-gray-400 space-y-2 mt-4">
            <li>Xây dựng các kịch bản tự động hóa cho khách hàng nhỏ.</li>
            <li>Tích hợp API của bên thứ ba (Google Sheets, Telegram, CRM).</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

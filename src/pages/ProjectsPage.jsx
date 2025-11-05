// src/pages/ProjectsPage.jsx
import React from "react";
import { PageHeader } from "../components/PageHeader";
import { images } from "../assets";
export const ProjectsPage = () => {
  const projects = [
    {
      title: "Hệ thống Đồng bộ Đơn hàng Đa kênh",
      description:
        "Sử dụng n8n làm trung tâm, tự động lấy đơn hàng từ Shopee, Lazada API và đồng bộ về hệ thống OMS/ERP nội bộ. Giảm 90% thời gian xử lý thủ công.",
      tags: ["n8n", "ERP", "API", "Automation"],
      image: images.PJ1,
    },
    {
      title: "Module Báo cáo ERP Tùy chỉnh",
      description:
        "Xây dựng module báo cáo tài chính và kho vận tùy chỉnh trên nền tảng ERP hiện có, sử dụng SQL và React để hiển thị dữ liệu.",
      tags: ["React", "SQL", "ERP", "Data"],
      image: images.PJERP,
    },
    {
      title: "Chatbot Hỗ trợ Nội bộ",
      description:
        "Tích hợp chatbot (qua Telegram) với n8n để truy vấn nhanh thông tin đơn hàng, tồn kho từ cơ sở dữ liệu cho nhân viên nội bộ.",
      tags: ["n8n", "Chatbot", "Telegram API"],
      image: images.PJCHATBOT,
    },
  ];

  return (
    <div className="w-full">
      <PageHeader title="Dự Án" subtitle="Những gì tôi đã xây dựng" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div
            key={project.title}
            className="bg-gray-900 rounded-lg overflow-hidden shadow-lg transform hover:-translate-y-2 transition-transform duration-300"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h4 className="text-xl font-semibold text-white mb-2">
                {project.title}
              </h4>
              <p className="text-gray-400 mb-4 text-sm">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-blue-900 text-blue-300 px-2 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

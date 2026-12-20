// src/pages/ProjectsPage.jsx
import React from "react";
import { PageHeader } from "../components/PageHeader";
import { images } from "../assets";

export const ProjectsPage = () => {
  const projects = [
    {
      title: "Warranty-Central — ERP Bán lẻ, Bảo hành & Sửa chữa Đa kênh",
      description:
        "Nền tảng hợp nhất POS bán lẻ, Thương mại điện tử, Bảo hành điện tử theo Serial/IMEI và Trung tâm sửa chữa & điều phối kỹ thuật viên tại nhà. Tối ưu tìm kiếm bằng Multi-Layer Cache + Meilisearch (<10ms–120ms), thanh toán VietQR realtime qua SePay Webhook + Laravel Reverb WebSocket và phân quyền động 35 quyền RBAC.",
      tags: ["Laravel 13", "React", "TypeScript", "Meilisearch", "WebSocket"],
      image: images.PJ_WARRANTY_CENTRAL,
      tech: "Laravel 13, React 18, TypeScript, Inertia.js, Reverb, SePay VietQR",
      database: "MySQL 8.4 & Meilisearch (Laravel Scout)",
      host: "Cloudflare Tunnel / Self-Hosted (Laragon & Queue Worker)",
      status: "Hoạt động tốt",
    },
    {
      title: "Hệ thống Quản lý Đào tạo Sau Đại học",
      description:
        "Hệ thống quản lý toàn diện quy trình đào tạo sau đại học bao gồm quản lý thông tin học viên, quá trình học tập, xét duyệt đề tài luận văn thạc sĩ/tiến sĩ, phân công giảng viên hướng dẫn và lên lịch hội đồng bảo vệ luận văn.",
      tags: [".NET Core", "C#", "SQL Server", "IIS", "Web API"],
      image: images.PJ_QLSDH,
      tech: "ASP.NET Core Web API, Entity Framework Core",
      database: "Microsoft SQL Server (SSMS)",
      host: "IIS Server / Docker Container",
      downloadUrl: "https://drive.google.com/file/d/16BGyhoMteJIbOmwjUX2wN7PjASAyLqEa/view?usp=sharing",
      downloadText: "Tải App Desktop",
      testAccount: "Username: admin | Pass: Admin123",
    },
    {
      title: "Hệ thống Quản trị Nhân sự HUIT (HUIT ERP)",
      description:
        "Hệ thống quản lý nhân sự tổng thể (ERP) hỗ trợ quản lý hồ sơ nhân viên, chấm công vân tay & nhận diện khuôn mặt, tính lương tự động, đánh giá KPI tháng, khen thưởng kỷ luật và quản lý nghỉ phép.",
      tags: ["React", "TypeScript", "Node.js", "PostgreSQL", "Socket.io"],
      image: images.PJ_HUIT_ERP,
      tech: "ReactJS, TypeScript, Node.js (Express), Tailwind CSS",
      database: "PostgreSQL (Prisma ORM)",
      host: "Vercel / VPS Cloud (Docker)",
      status: "Đang phát triển",
      demoUrl: "https://danghoa-erp.site/",
    },
    {
      title: "Hạ tầng Máy chủ DevOps & Homelab",
      description:
        "Thiết kế và quản trị hệ thống máy chủ tự host (Self-Hosted Homelab) chạy trên nền tảng ảo hóa, tự động hóa quy trình CI/CD để triển khai nhanh ứng dụng, cấu hình phân giải tên miền bảo mật và giám sát phần cứng thời gian thực.",
      tags: ["Proxmox", "Docker", "Nginx", "CI/CD", "Grafana"],
      image: images.PJ_DEVOPS,
      tech: "Proxmox VE, Ubuntu Server, Portainer, GitHub Actions, Docker Compose",
      database: "PostgreSQL & Redis (Dockerized)",
      host: "Self-Hosted (Mini PC Homelab)",
      status: "Hoạt động tốt",
    },
    {
      title: "Hệ thống Đồng bộ Đơn hàng Đa kênh",
      description:
        "Sử dụng n8n làm trung tâm, tự động lấy đơn hàng từ Shopee, Lazada API và đồng bộ về hệ thống OMS/ERP nội bộ. Giảm 90% thời gian xử lý thủ công.",
      tags: ["n8n", "ERP", "API", "Automation"],
      image: images.PJ1,
      tech: "n8n Workflows, Webhooks, REST API",
      database: "PostgreSQL (n8n DB)",
      host: "Docker container on Linux VPS",
      downloadUrl: "#",
      downloadText: "Tải quy trình n8n",
    },
    {
      title: "Module Báo cáo ERP Tùy chỉnh",
      description:
        "Xây dựng module báo cáo tài chính và kho vận tùy chỉnh trên nền tảng ERP hiện có, sử dụng SQL và React để hiển thị dữ liệu.",
      tags: ["React", "SQL", "ERP", "Data"],
      image: images.PJERP,
      tech: "React, Node.js, Express, Chart.js",
      database: "Microsoft SQL Server",
      host: "IIS Server (On-Premises)",
    },
    {
      title: "Chatbot Hỗ trợ Nội bộ",
      description:
        "Tích hợp chatbot (qua Telegram) với n8n để truy vấn nhanh thông tin đơn hàng, tồn kho từ cơ sở dữ liệu cho nhân viên nội bộ.",
      tags: ["n8n", "Chatbot", "Telegram API"],
      image: images.PJCHATBOT,
      tech: "n8n, Telegram Bot API, Node.js",
      database: "Redis & SQLite",
      host: "Linux VPS Cloud",
    },
  ];

  return (
    <div className="w-full">
      <PageHeader title="Dự Án" subtitle="Những gì tôi đã xây dựng" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div
            key={project.title}
            className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-2xl flex flex-col justify-between transform hover:-translate-y-2 transition-all duration-300"
          >
            <div>
              <div className="relative group overflow-hidden h-48 w-full bg-gray-950">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60"></div>
                {project.status && (
                  <div className={`absolute top-3 right-3 flex items-center gap-1.5 font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full shadow-lg backdrop-blur-sm ${
                    project.status === "Đang phát triển"
                      ? "bg-amber-500/95 text-gray-950"
                      : "bg-emerald-500/95 text-gray-950"
                  }`}>
                    <span className="relative flex h-1.5 w-1.5">
                      <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                        project.status === "Đang phát triển" ? "bg-red-500" : "bg-emerald-400"
                      }`}></span>
                      <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${
                        project.status === "Đang phát triển" ? "bg-red-500" : "bg-emerald-400"
                      }`}></span>
                    </span>
                    {project.status}
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <h4 className="text-xl font-bold text-white mb-2 tracking-wide">
                  {project.title}
                </h4>
                <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Technical Specifications */}
                <div className="mt-4 pt-4 border-t border-gray-800/80 space-y-2.5 text-xs text-gray-300">
                  {project.tech && (
                    <div className="flex items-start gap-2">
                      <span className="text-blue-400 font-semibold w-24 shrink-0">Công nghệ:</span>
                      <span className="text-gray-400">{project.tech}</span>
                    </div>
                  )}
                  {project.database && (
                    <div className="flex items-start gap-2">
                      <span className="text-emerald-400 font-semibold w-24 shrink-0">Cơ sở dữ liệu:</span>
                      <span className="text-gray-400">{project.database}</span>
                    </div>
                  )}
                  {project.host && (
                    <div className="flex items-start gap-2">
                      <span className="text-purple-400 font-semibold w-24 shrink-0">Host/Deploy:</span>
                      <span className="text-gray-400">{project.host}</span>
                    </div>
                  )}
                  {project.testAccount && (
                    <div className="flex items-start gap-2">
                      <span className="text-amber-400 font-semibold w-24 shrink-0">Tài khoản test:</span>
                      <span className="text-gray-300 font-mono bg-amber-950/20 border border-amber-900/30 px-1.5 py-0.5 rounded text-[11px]">{project.testAccount}</span>
                    </div>
                  )}
                  {project.status && (
                    <div className="flex items-start gap-2">
                      <span className="text-amber-400 font-semibold w-24 shrink-0">Trạng thái:</span>
                      <span className={`font-semibold px-2 py-0.5 rounded text-[10px] ${
                        project.status === "Đang phát triển"
                          ? "text-amber-300 bg-amber-950/45 border border-amber-800/40"
                          : "text-emerald-300 bg-emerald-950/45 border border-emerald-800/40"
                      }`}>{project.status}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="px-6 pb-6 pt-2">
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] bg-blue-950/80 text-blue-300 border border-blue-900/50 px-2 py-0.5 rounded-md font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {(project.downloadUrl || project.demoUrl) && (
                <div className="pt-2 border-t border-gray-800/50 flex justify-end gap-2.5">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-semibold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-3.5 py-2 rounded-lg shadow-lg shadow-teal-900/20 hover:shadow-teal-900/35 transform hover:-translate-y-0.5 transition-all duration-200"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                      Xem Demo
                    </a>
                  )}
                  {project.downloadUrl && project.downloadUrl !== "#" && (
                    <a
                      href={project.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-3.5 py-2 rounded-lg shadow-lg shadow-indigo-900/20 hover:shadow-indigo-900/35 transform hover:-translate-y-0.5 transition-all duration-200"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="7 10 12 15 17 10" />
                        <line x1="12" y1="15" x2="12" y2="3" />
                      </svg>
                      {project.downloadText || "Tải mã nguồn"}
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// src/pages/SkillsPage.jsx
import React from "react";
import { PageHeader } from "../components/PageHeader";
import { TiltCard3D } from "../components/TiltCard3D";
import { allIcons } from "../components/Icons";

export const SkillsPage = () => {
  const skillGroups = [
    {
      title: "Backend & API",
      items: [
        "ASP.NET Core (C# / Web API)",
        "PHP 8.3 / Laravel 13",
        "Go (Gin, GORM, Swagger)",
        "Node.js (Express, Cron)",
        "RESTful API & Laravel Sanctum",
        "3-Layer / Repository & Service Pattern",
      ],
    },
    {
      title: "Frontend & Desktop",
      items: [
        "React 18 / 19",
        "TypeScript",
        "Inertia.js",
        "Tailwind CSS",
        "Laravel Blade SSR",
        "WPF (.NET Desktop)",
      ],
    },
    {
      title: "Cơ sở dữ liệu & Tìm kiếm",
      items: [
        "Microsoft SQL Server",
        "MySQL 8 (ACID & Pessimistic Lock)",
        "PostgreSQL",
        "Meilisearch (Laravel Scout)",
        "Redis & SQLite",
        "MinIO Object Storage",
      ],
    },
    {
      title: "Realtime, Automation & DevOps",
      items: [
        "WebSocket (Laravel Reverb, Socket.io)",
        "SePay VietQR & Webhook",
        "n8n Automation Workflows",
        "Docker & Docker Compose",
        "Proxmox VE & Ubuntu Server",
        "Nginx, IIS, Cloudflare Tunnel & GitHub Actions",
      ],
    },
  ];

  const softSkills = [
    "Tiếng Anh (Đọc hiểu tài liệu & giao tiếp chuyên ngành)",
    "Phân tích & thiết kế quy trình nghiệp vụ (ERP / OMS / POS)",
    "Thiết kế kiến trúc tách biệt & tối ưu truy vấn / caching",
    "Quản trị & triển khai hạ tầng máy chủ Self-Hosted",
    "Tư duy hệ thống & nghiên cứu công nghệ mới",
  ];

  return (
    <div className="w-full max-w-5xl mx-auto">
      <PageHeader title="Kỹ Năng" subtitle="Công nghệ và năng lực chuyên môn" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {skillGroups.map((group) => (
          <TiltCard3D key={group.title} maxTilt={5} className="rounded-lg">
            <div className="bg-zinc-950/90 backdrop-blur-sm border border-zinc-800 hover:border-zinc-600 rounded-lg p-6 h-full transition-colors">
              <h3 className="text-base font-semibold text-white mb-4 pb-2 border-b border-zinc-900">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs font-mono bg-zinc-900 text-zinc-200 border border-zinc-800 px-2.5 py-1.5 rounded"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </TiltCard3D>
        ))}
      </div>

      <div>
        <h3 className="text-lg font-semibold text-white mb-5 border-b border-zinc-800 pb-2 tracking-wide">
          Ngôn ngữ &amp; Kỹ năng chuyên môn khác
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {softSkills.map((skill) => (
            <div
              key={skill}
              className="bg-zinc-950 border border-zinc-800 p-4 rounded-lg flex items-center hover:border-zinc-600 transition-colors"
            >
              <allIcons.checkCircle className="w-4 h-4 text-white mr-3 shrink-0" />
              <span className="text-zinc-300 text-sm">{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// src/pages/ProjectsPage.jsx
import React from "react";
import { PageHeader } from "../components/PageHeader";
import { images } from "../assets";

const GithubIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

export const ProjectsPage = () => {
  const projects = [
    {
      period: "12/2026",
      exactDates: "06/12/2026",
      title: "Full Project Context — Persistent Memory Bank Skill",
      description:
        "Bộ nhớ dự án dùng chung giữa các AI Coding Agent (Antigravity, Claude Code, Cursor). Lưu trữ kiến trúc, nghiệp vụ, quy ước code và điểm bàn giao trong 5 file `.ai-context/`, hỗ trợ cài đặt nhanh qua 1 lệnh `npx` từ GitHub.",
      tags: ["Python", "Node.js CLI", "AI Agents", "Persistent Memory", "Skill"],
      tech: "Python 3.10+ (Stdlib), Node.js 20+ CLI (npx), Markdown Rules",
      database: "Structured File-based Memory (.ai-context/)",
      host: "GitHub Package (npx github:HoaDepZay/Skill_PersistentMemoryBank)",
      status: "Hoạt động tốt",
      repos: [
        {
          label: "GitHub",
          url: "https://github.com/HoaDepZay/Skill_PersistentMemoryBank",
        },
      ],
    },
    {
      period: "09/2026 – 12/2026",
      exactDates: "08/09/2026 – 14/12/2026",
      title: "Hệ thống Quản lý Tuyển dụng (RMS)",
      description:
        "Hệ thống quản lý quy trình tuyển dụng doanh nghiệp thiết kế theo kiến trúc 3 tầng (Core, DAL, BLL, Web), hỗ trợ quản lý tin tuyển dụng, hồ sơ ứng viên, lịch phỏng vấn và đóng gói triển khai đồng bộ qua Docker.",
      tags: ["ASP.NET Core", "C#", "SQL Server", "Docker", "3-Layer"],
      tech: "ASP.NET Core (RMS.Core, RMS.DAL, RMS.BLL, RMS.Web), C#",
      database: "Microsoft SQL Server",
      host: "Docker Compose / Containerized",
      status: "Hoạt động tốt",
      repos: [
        {
          label: "GitHub",
          url: "https://github.com/HoaDepZay/RecruitmentManagementSystem_ASP.NET_CORE",
        },
      ],
    },
    {
      period: "08/2026 – 12/2026",
      exactDates: "20/08/2026 – 18/12/2026",
      title: "Warranty-Central — ERP Bán lẻ, Bảo hành & Sửa chữa Đa kênh",
      description:
        "Nền tảng hợp nhất POS bán lẻ, Thương mại điện tử, Bảo hành điện tử theo Serial/IMEI và Trung tâm sửa chữa & điều phối kỹ thuật viên tại nhà. Tối ưu tìm kiếm bằng Multi-Layer Cache + Meilisearch (<10ms–120ms), thanh toán VietQR realtime qua SePay Webhook + Laravel Reverb WebSocket và phân quyền động 35 quyền RBAC.",
      tags: ["Laravel 13", "React 18", "TypeScript", "Meilisearch", "WebSocket"],
      tech: "Laravel 13, React 18, TypeScript, Inertia.js, Reverb, SePay VietQR",
      database: "MySQL 8.4 & Meilisearch (Laravel Scout)",
      host: "Cloudflare Tunnel / Self-Hosted (Laragon & Queue Worker)",
      status: "Hoạt động tốt",
      repos: [
        {
          label: "GitHub",
          url: "https://github.com/HoaDepZay/Warranty-Central",
        },
      ],
    },
    {
      period: "07/2026 – 08/2026",
      exactDates: "28/07/2026 – 20/08/2026",
      title: "Visual Finance — Quản lý Chi tiêu Cá nhân (PEM)",
      description:
        "Ứng dụng quản lý tài chính và chi tiêu cá nhân tách biệt Frontend & Backend. Hỗ trợ theo dõi dòng tiền trực quan qua biểu đồ, phân loại danh mục thu chi, chụp hóa đơn và lưu trữ ảnh chứng từ trên Object Storage.",
      tags: ["React 19", "TypeScript", "Go (Gin)", "SQL Server", "MinIO"],
      tech: "React 19, TypeScript, Tailwind CSS v4, Recharts | Go 1.26 (Gin, GORM, Swagger)",
      database: "Microsoft SQL Server & MinIO Object Storage",
      host: "Vercel (FE) / Docker Compose (BE)",
      status: "Hoạt động tốt",
      repos: [
        {
          label: "Frontend",
          url: "https://github.com/HoaDepZay/PEM-FE",
        },
        {
          label: "Backend",
          url: "https://github.com/HoaDepZay/PEM-BE",
        },
      ],
    },
    {
      period: "05/2026 – 06/2026",
      exactDates: "23/05/2026 – 06/06/2026",
      title: "Hệ thống Quản lý Đào tạo Sau Đại học",
      description:
        "Hệ thống quản lý toàn diện quy trình đào tạo sau đại học bao gồm quản lý thông tin học viên, quá trình học tập, xét duyệt đề tài luận văn thạc sĩ/tiến sĩ, phân công giảng viên hướng dẫn và lên lịch hội đồng bảo vệ luận văn.",
      tags: [".NET Core", "WPF", "C#", "SQL Server", "Web API"],
      image: images.PJ_QLSDH,
      tech: "ASP.NET Core Web API, Entity Framework Core, WPF Desktop",
      database: "Microsoft SQL Server (SSMS)",
      host: "IIS Server / Docker Container",
      downloadUrl:
        "https://drive.google.com/file/d/16BGyhoMteJIbOmwjUX2wN7PjASAyLqEa/view?usp=sharing",
      downloadText: "Tải App Desktop",
      testAccount: "Username: admin | Pass: Admin123",
      repos: [
        {
          label: "GitHub",
          url: "https://github.com/HoaDepZay/Do-An-Dotnet",
        },
      ],
    },
    {
      period: "02/2026 – 07/2026",
      exactDates: "12/02/2026 – 26/07/2026",
      title: "Hệ thống Quản trị Nhân sự HUIT (HUIT ERP)",
      description:
        "Hệ thống quản lý nhân sự tổng thể (ERP) tách biệt Frontend & Backend, hỗ trợ quản lý hồ sơ nhân viên, chấm công vân tay & nhận diện khuôn mặt, tính lương tự động, đánh giá KPI tháng, khen thưởng kỷ luật và quản lý nghỉ phép.",
      tags: ["React", "TypeScript", "Node.js", "PostgreSQL", "Socket.io"],
      image: images.PJ_HUIT_ERP,
      tech: "ReactJS, TypeScript, Tailwind CSS | Node.js (Express), Socket.io, Cron",
      database: "PostgreSQL / SQL Server",
      host: "Vercel / VPS Cloud (Docker)",
      status: "Đang phát triển",
      demoUrl: "https://danghoa-erp.site/",
      repos: [
        {
          label: "Frontend",
          url: "https://github.com/HoaDepZay/danghoa-erp-font-end",
        },
        {
          label: "Backend",
          url: "https://github.com/HoaDepZay/danghoa-erp-back-end",
        },
      ],
    },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto pb-8">
      <PageHeader
        title="Dự Án"
        subtitle="Hành trình phát triển sản phẩm theo dòng thời gian (GitHub)"
      />

      <div className="relative pl-6 md:pl-8 border-l border-zinc-800 space-y-10">
        {projects.map((project, index) => (
          <div key={project.title} className="relative group">
            {/* Timeline node */}
            <span
              className={`absolute -left-[31px] md:-left-[39px] top-1.5 w-3 h-3 rounded-full border-2 border-black transition-colors duration-200 ${
                index === 0
                  ? "bg-white"
                  : "bg-zinc-600 group-hover:bg-white"
              }`}
            />

            {/* Timeline date header */}
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="inline-flex items-center text-xs font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded bg-zinc-900 text-white border border-zinc-700 font-mono">
                {project.period}
              </span>
              <span className="text-xs text-zinc-500 font-mono">
                {project.exactDates}
              </span>
            </div>

            {/* Project Card */}
            <div className="bg-zinc-950 border border-zinc-800 hover:border-zinc-600 rounded-lg overflow-hidden flex flex-col lg:flex-row transition-colors duration-200">
              {/* Project Image (chỉ hiển thị nếu có ảnh thật) */}
              {project.image && (
                <div className="relative overflow-hidden w-full lg:w-72 xl:w-80 h-48 lg:h-auto shrink-0 bg-black border-b lg:border-b-0 lg:border-r border-zinc-800">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              )}

              {/* Project Details */}
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2.5">
                    <h4 className="text-lg md:text-xl font-bold text-white tracking-tight">
                      {project.title}
                    </h4>
                    {project.status && (
                      <span
                        className={`text-[11px] font-medium px-2.5 py-0.5 rounded border shrink-0 ${
                          project.status === "Đang phát triển"
                            ? "border-zinc-700 text-zinc-300 bg-zinc-900"
                            : "border-zinc-600 text-white bg-zinc-900"
                        }`}
                      >
                        {project.status}
                      </span>
                    )}
                  </div>

                  <p className="text-zinc-400 mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technical Specifications */}
                  <div className="mt-4 pt-4 border-t border-zinc-900 space-y-1.5 text-xs">
                    {project.tech && (
                      <div className="flex items-start gap-2">
                        <span className="text-zinc-500 font-medium w-28 shrink-0">
                          Công nghệ:
                        </span>
                        <span className="text-zinc-300">{project.tech}</span>
                      </div>
                    )}
                    {project.database && (
                      <div className="flex items-start gap-2">
                        <span className="text-zinc-500 font-medium w-28 shrink-0">
                          Cơ sở dữ liệu:
                        </span>
                        <span className="text-zinc-300">{project.database}</span>
                      </div>
                    )}
                    {project.host && (
                      <div className="flex items-start gap-2">
                        <span className="text-zinc-500 font-medium w-28 shrink-0">
                          Host/Deploy:
                        </span>
                        <span className="text-zinc-300">{project.host}</span>
                      </div>
                    )}
                    {project.testAccount && (
                      <div className="flex items-start gap-2">
                        <span className="text-zinc-500 font-medium w-28 shrink-0">
                          Tài khoản test:
                        </span>
                        <span className="text-zinc-200 font-mono bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded text-[11px]">
                          {project.testAccount}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Tags & Actions */}
                <div className="mt-5 pt-4 border-t border-zinc-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] bg-zinc-900 text-zinc-300 border border-zinc-800 px-2 py-0.5 rounded font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {project.repos?.map((repo) => (
                      <a
                        key={repo.url}
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-medium bg-transparent hover:bg-zinc-900 text-zinc-200 hover:text-white border border-zinc-700 hover:border-white px-3 py-1.5 rounded-md transition-colors"
                      >
                        <GithubIcon />
                        {repo.label}
                      </a>
                    ))}

                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-semibold bg-white hover:bg-zinc-200 text-black px-3.5 py-1.5 rounded-md transition-colors"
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
                        className="flex items-center gap-1.5 text-xs font-semibold bg-white hover:bg-zinc-200 text-black px-3.5 py-1.5 rounded-md transition-colors"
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
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

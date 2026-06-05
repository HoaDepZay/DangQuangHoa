// src/pages/SkillsPage.jsx
import React from "react";
import { PageHeader } from "../components/PageHeader";
import { allIcons } from "../components/Icons";

export const SkillsPage = () => {
  const skillsData = {
    "Phát triển Phần mềm (Software Development)": [
      { name: ".NET Core (C# / ASP.NET Web API)", level: 85 },
      { name: "ReactJS & Tailwind CSS", level: 80 },
      { name: "Node.js (Express / REST API)", level: 75 },
      { name: "TypeScript", level: 75 },
      { name: "n8n (Automation Workflows)", level: 90 },
      { name: "ERP System Development", level: 80 },
    ],
    "Cơ sở dữ liệu (Database)": [
      { name: "Microsoft SQL Server", level: 85 },
      { name: "PostgreSQL (Prisma ORM / EF Core)", level: 80 },
      { name: "Redis & SQLite", level: 75 },
    ],
    "Vận hành & DevOps (DevOps & Hosting)": [
      { name: "Docker & Docker Compose", level: 85 },
      { name: "Proxmox VE (Virtualization & Homelab)", level: 80 },
      { name: "IIS Server & Nginx Web Server", level: 80 },
      { name: "GitHub Actions (CI/CD Pipelines)", level: 75 },
      { name: "Linux Server Administration (Ubuntu)", level: 75 },
    ],
    "Ngôn ngữ & Kỹ năng mềm": [
      "Tiếng Anh (Giao tiếp chuyên ngành)",
      "Phân tích & Thiết kế quy trình hệ thống (OMS/ERP)",
      "Tư duy logic & Giải quyết vấn đề",
      "Quản trị & Triển khai hạ tầng máy chủ",
      "Tự học & Nghiên cứu công nghệ mới",
    ],
  };

  return (
    <div className="w-full">
      <PageHeader title="Kỹ Năng" subtitle="Công cụ và năng lực chuyên môn" />

      {/* Kỹ năng chuyên môn & Công cụ theo nhóm */}
      {Object.entries(skillsData)
        .filter(([category]) => category !== "Ngôn ngữ & Kỹ năng mềm")
        .map(([category, skills]) => (
          <div key={category} className="mb-10 animate-fade-in">
            <h3 className="text-2xl font-bold text-white mb-6 border-b border-gray-800 pb-2.5 tracking-wide">
              {category}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
              {skills.map((skill) => (
                <div key={skill.name} className="group">
                  <div className="flex justify-between mb-1.5">
                    <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors duration-200">
                      {skill.name}
                    </span>
                    <span className="text-xs font-semibold text-blue-400">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-800/80 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full shadow-md shadow-blue-500/10 transition-all duration-500 group-hover:from-blue-400 group-hover:to-indigo-400"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

      {/* Kỹ năng mềm */}
      <div className="mt-6">
        <h3 className="text-2xl font-bold text-white mb-6 border-b border-gray-800 pb-2.5 tracking-wide">
          Ngôn ngữ & Kỹ năng mềm
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skillsData["Ngôn ngữ & Kỹ năng mềm"].map((skill) => (
            <div
              key={skill}
              className="bg-gray-900/60 border border-gray-800/60 p-4 rounded-xl flex items-center hover:bg-gray-800/40 hover:border-gray-700/60 transition-all duration-300"
            >
              <allIcons.checkCircle className="w-5 h-5 text-emerald-400 mr-3.5 shrink-0" />
              <span className="text-gray-300 font-medium text-sm leading-relaxed">{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
